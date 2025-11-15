 (cd "$(git rev-parse --show-toplevel)" && git apply --3way <<'EOF' 
diff --git a/backend/src/modules/auth/auth.module.ts b/backend/src/modules/auth/auth.module.ts
new file mode 100644
index 0000000000000000000000000000000000000000..8460f56a892e14ee240eacf8468c787424afbdb1
--- /dev/null
+++ b/backend/src/modules/auth/auth.module.ts
@@ -0,0 +1,30 @@
+import { Module } from '@nestjs/common';
+import { JwtModule } from '@nestjs/jwt';
+import { TypeOrmModule } from '@nestjs/typeorm';
+import { AuthService } from './auth.service';
+import { AuthController } from './auth.controller';
+import { UsersModule } from '../users/users.module';
+import { Role } from '../../database/entities/role.entity';
+import { AuditLog } from '../../database/entities/audit-log.entity';
+import { ConfigModule, ConfigService } from '@nestjs/config';
+
+@Module({
+  imports: [
+    ConfigModule,
+    UsersModule,
+    TypeOrmModule.forFeature([Role, AuditLog]),
+    JwtModule.registerAsync({
+      imports: [ConfigModule],
+      inject: [ConfigService],
+      useFactory: async (configService: ConfigService) => ({
+        secret: configService.get('JWT_ACCESS_SECRET', 'access-secret'),
+        signOptions: {
+          expiresIn: configService.get('JWT_ACCESS_EXPIRES', '15m')
+        }
+      })
+    })
+  ],
+  controllers: [AuthController],
+  providers: [AuthService]
+})
+export class AuthModule {}
 
EOF
)
