 (cd "$(git rev-parse --show-toplevel)" && git apply --3way <<'EOF' 
diff --git a/backend/src/modules/users/users.module.ts b/backend/src/modules/users/users.module.ts
new file mode 100644
index 0000000000000000000000000000000000000000..a46b7f1bfcbe65a03b4e1ddd8e5d156620ec436a
--- /dev/null
+++ b/backend/src/modules/users/users.module.ts
@@ -0,0 +1,14 @@
+import { Module } from '@nestjs/common';
+import { TypeOrmModule } from '@nestjs/typeorm';
+import { UsersService } from './users.service';
+import { UsersController } from './users.controller';
+import { User } from '../../database/entities/user.entity';
+import { Profile } from '../../database/entities/profile.entity';
+
+@Module({
+  imports: [TypeOrmModule.forFeature([User, Profile])],
+  controllers: [UsersController],
+  providers: [UsersService],
+  exports: [UsersService]
+})
+export class UsersModule {}
 
EOF
)
