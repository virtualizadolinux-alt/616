 (cd "$(git rev-parse --show-toplevel)" && git apply --3way <<'EOF' 
diff --git a/backend/src/modules/auth/auth.service.ts b/backend/src/modules/auth/auth.service.ts
new file mode 100644
index 0000000000000000000000000000000000000000..67a74750be3f70153e8670a8042bade778dc658b
--- /dev/null
+++ b/backend/src/modules/auth/auth.service.ts
@@ -0,0 +1,148 @@
+import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
+import { JwtService } from '@nestjs/jwt';
+import { ConfigService } from '@nestjs/config';
+import { UsersService } from '../users/users.service';
+import { RegisterDto } from './dto/register.dto';
+import { LoginDto } from './dto/login.dto';
+import { RefreshTokenDto } from './dto/refresh-token.dto';
+import { Tokens } from './interfaces/tokens.interface';
+import * as bcrypt from 'bcrypt';
+import { InjectRepository } from '@nestjs/typeorm';
+import { Repository } from 'typeorm';
+import { Role } from '../../database/entities/role.entity';
+import { AuditLog } from '../../database/entities/audit-log.entity';
+import { JwtPayload } from './interfaces/jwt-payload.interface';
+
+@Injectable()
+export class AuthService {
+  constructor(
+    private readonly usersService: UsersService,
+    private readonly jwtService: JwtService,
+    private readonly configService: ConfigService,
+    @InjectRepository(Role)
+    private readonly rolesRepository: Repository<Role>,
+    @InjectRepository(AuditLog)
+    private readonly auditLogRepository: Repository<AuditLog>
+  ) {}
+
+  async register(dto: RegisterDto, ipAddress?: string): Promise<Tokens> {
+    const existingUser = await this.usersService.findByEmail(dto.email);
+    if (existingUser) {
+      throw new ConflictException('Email already in use');
+    }
+
+    const hashedPassword = await this.hashData(dto.password);
+    const defaultRole = await this.getOrCreateRole('user');
+
+    const user = await this.usersService.create(dto, hashedPassword, [defaultRole]);
+    await this.logAction('auth.register', user.id, ipAddress, {
+      email: dto.email
+    });
+
+    const tokens = await this.getTokens(user.id, user.email, user.roles.map((role) => role.name));
+    await this.updateRefreshToken(user.id, tokens.refreshToken);
+
+    return tokens;
+  }
+
+  async login(dto: LoginDto, ipAddress?: string): Promise<Tokens> {
+    const user = await this.usersService.findByEmail(dto.email);
+    if (!user) {
+      throw new UnauthorizedException('Invalid credentials');
+    }
+
+    const passwordMatches = await bcrypt.compare(dto.password, user.password);
+    if (!passwordMatches) {
+      throw new UnauthorizedException('Invalid credentials');
+    }
+
+    const tokens = await this.getTokens(user.id, user.email, user.roles.map((role) => role.name));
+    await this.updateRefreshToken(user.id, tokens.refreshToken);
+    await this.logAction('auth.login', user.id, ipAddress);
+
+    return tokens;
+  }
+
+  async refresh(userId: string, refreshToken: string, ipAddress?: string): Promise<Tokens> {
+    const user = await this.usersService.findById(userId);
+
+    if (!user.currentHashedRefreshToken) {
+      throw new UnauthorizedException('No refresh token set');
+    }
+
+    const refreshMatches = await bcrypt.compare(refreshToken, user.currentHashedRefreshToken);
+    if (!refreshMatches) {
+      throw new UnauthorizedException('Invalid refresh token');
+    }
+
+    const tokens = await this.getTokens(user.id, user.email, user.roles.map((role) => role.name));
+    await this.updateRefreshToken(user.id, tokens.refreshToken);
+    await this.logAction('auth.refresh', user.id, ipAddress);
+
+    return tokens;
+  }
+
+  async validateRefreshToken(dto: RefreshTokenDto): Promise<JwtPayload> {
+    try {
+      const payload = await this.jwtService.verifyAsync<JwtPayload>(dto.refreshToken, {
+        secret: this.configService.get('JWT_REFRESH_SECRET', 'refresh-secret')
+      });
+      return payload;
+    } catch (error) {
+      throw new UnauthorizedException('Invalid refresh token');
+    }
+  }
+
+  private async updateRefreshToken(userId: string, refreshToken: string): Promise<void> {
+    const hashedRefreshToken = await this.hashData(refreshToken);
+    await this.usersService.updateRefreshToken(userId, hashedRefreshToken);
+  }
+
+  private async getTokens(userId: string, email: string, roles: string[]): Promise<Tokens> {
+    const payload: JwtPayload = {
+      sub: userId,
+      email,
+      roles
+    };
+
+    const [accessToken, refreshToken] = await Promise.all([
+      this.jwtService.signAsync(payload, {
+        secret: this.configService.get('JWT_ACCESS_SECRET', 'access-secret'),
+        expiresIn: this.configService.get('JWT_ACCESS_EXPIRES', '15m')
+      }),
+      this.jwtService.signAsync(payload, {
+        secret: this.configService.get('JWT_REFRESH_SECRET', 'refresh-secret'),
+        expiresIn: this.configService.get('JWT_REFRESH_EXPIRES', '7d')
+      })
+    ]);
+
+    return {
+      accessToken,
+      refreshToken
+    };
+  }
+
+  private async hashData(data: string): Promise<string> {
+    const saltRounds = Number(this.configService.get('BCRYPT_SALT_ROUNDS', '10'));
+    return bcrypt.hash(data, saltRounds);
+  }
+
+  private async getOrCreateRole(name: string): Promise<Role> {
+    let role = await this.rolesRepository.findOne({ where: { name } });
+    if (!role) {
+      role = this.rolesRepository.create({ name });
+      role = await this.rolesRepository.save(role);
+    }
+    return role;
+  }
+
+  private async logAction(action: string, userId?: string, ipAddress?: string, metadata?: Record<string, any>): Promise<void> {
+    const log = this.auditLogRepository.create({
+      action,
+      user: userId ? { id: userId } as any : undefined,
+      ipAddress,
+      metadata
+    });
+    await this.auditLogRepository.save(log);
+  }
+}
 
EOF
)
