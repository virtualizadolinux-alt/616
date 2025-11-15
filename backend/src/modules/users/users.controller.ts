 (cd "$(git rev-parse --show-toplevel)" && git apply --3way <<'EOF' 
diff --git a/backend/src/modules/users/users.controller.ts b/backend/src/modules/users/users.controller.ts
new file mode 100644
index 0000000000000000000000000000000000000000..40a20009a3ad873f20eae733c0979f3a90f9a089
--- /dev/null
+++ b/backend/src/modules/users/users.controller.ts
@@ -0,0 +1,16 @@
+import { Controller, Get } from '@nestjs/common';
+import { UsersService } from './users.service';
+import { User } from '../../database/entities/user.entity';
+
+type SafeUser = Omit<User, 'password' | 'currentHashedRefreshToken'>;
+
+@Controller('users')
+export class UsersController {
+  constructor(private readonly usersService: UsersService) {}
+
+  @Get()
+  async findAll(): Promise<SafeUser[]> {
+    const users = await this.usersService.findAll();
+    return users.map(({ password, currentHashedRefreshToken, ...rest }) => rest as SafeUser);
+  }
+}
 
EOF
)
