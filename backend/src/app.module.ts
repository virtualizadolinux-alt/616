 (cd "$(git rev-parse --show-toplevel)" && git apply --3way <<'EOF' 
diff --git a/backend/src/app.module.ts b/backend/src/app.module.ts
new file mode 100644
index 0000000000000000000000000000000000000000..a630fe44a38e2abaf6ec7fc2678f135868d4a76b
--- /dev/null
+++ b/backend/src/app.module.ts
@@ -0,0 +1,29 @@
+import { Module } from '@nestjs/common';
+import { ConfigModule } from '@nestjs/config';
+import { TypeOrmModule } from '@nestjs/typeorm';
+import { AuthModule } from './modules/auth/auth.module';
+import { UsersModule } from './modules/users/users.module';
+import { ProfilesModule } from './modules/profiles/profiles.module';
+import { AuditLogsModule } from './modules/audit-logs/audit-logs.module';
+import { typeOrmConfig } from './config/typeorm.config';
+import { AuditLog } from './database/entities/audit-log.entity';
+import { Role } from './database/entities/role.entity';
+import { User } from './database/entities/user.entity';
+import { Profile } from './database/entities/profile.entity';
+
+@Module({
+  imports: [
+    ConfigModule.forRoot({ isGlobal: true }),
+    TypeOrmModule.forRootAsync({
+      useFactory: () => ({
+        ...typeOrmConfig,
+        entities: [User, Profile, Role, AuditLog]
+      })
+    }),
+    AuthModule,
+    UsersModule,
+    ProfilesModule,
+    AuditLogsModule
+  ]
+})
+export class AppModule {}
 
EOF
)
