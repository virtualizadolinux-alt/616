 (cd "$(git rev-parse --show-toplevel)" && git apply --3way <<'EOF' 
diff --git a/backend/src/modules/users/users.service.ts b/backend/src/modules/users/users.service.ts
new file mode 100644
index 0000000000000000000000000000000000000000..85a3fce1eee6cca96750b038210daac3b530fc88
--- /dev/null
+++ b/backend/src/modules/users/users.service.ts
@@ -0,0 +1,56 @@
+import { Injectable, NotFoundException } from '@nestjs/common';
+import { InjectRepository } from '@nestjs/typeorm';
+import { Repository } from 'typeorm';
+import { User } from '../../database/entities/user.entity';
+import { CreateUserDto } from './dto/create-user.dto';
+import { Profile } from '../../database/entities/profile.entity';
+import { Role } from '../../database/entities/role.entity';
+
+@Injectable()
+export class UsersService {
+  constructor(
+    @InjectRepository(User)
+    private readonly usersRepository: Repository<User>,
+    @InjectRepository(Profile)
+    private readonly profilesRepository: Repository<Profile>
+  ) {}
+
+  async create(dto: CreateUserDto, hashedPassword: string, roles: Role[]): Promise<User> {
+    const profile = this.profilesRepository.create({
+      firstName: dto.firstName,
+      lastName: dto.lastName,
+      bio: dto.bio
+    });
+
+    const user = this.usersRepository.create({
+      email: dto.email,
+      password: hashedPassword,
+      profile,
+      roles
+    });
+
+    return this.usersRepository.save(user);
+  }
+
+  async findByEmail(email: string): Promise<User | null> {
+    return this.usersRepository.findOne({ where: { email } });
+  }
+
+  async findById(id: string): Promise<User> {
+    const user = await this.usersRepository.findOne({ where: { id } });
+    if (!user) {
+      throw new NotFoundException('User not found');
+    }
+    return user;
+  }
+
+  async findAll(): Promise<User[]> {
+    return this.usersRepository.find({ order: { createdAt: 'DESC' } });
+  }
+
+  async updateRefreshToken(userId: string, refreshToken: string | null): Promise<void> {
+    await this.usersRepository.update(userId, {
+      currentHashedRefreshToken: refreshToken
+    });
+  }
+}
 
EOF
)
