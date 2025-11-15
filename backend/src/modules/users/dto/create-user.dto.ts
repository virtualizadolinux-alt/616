 (cd "$(git rev-parse --show-toplevel)" && git apply --3way <<'EOF' 
diff --git a/backend/src/modules/users/dto/create-user.dto.ts b/backend/src/modules/users/dto/create-user.dto.ts
new file mode 100644
index 0000000000000000000000000000000000000000..507ccb5dbb8b54d0aca7158c2dc4c7a819caee7b
--- /dev/null
+++ b/backend/src/modules/users/dto/create-user.dto.ts
@@ -0,0 +1,22 @@
+import { IsEmail, IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';
+
+export class CreateUserDto {
+  @IsEmail()
+  email!: string;
+
+  @IsString()
+  @MinLength(6)
+  password!: string;
+
+  @IsString()
+  @IsNotEmpty()
+  firstName!: string;
+
+  @IsString()
+  @IsNotEmpty()
+  lastName!: string;
+
+  @IsOptional()
+  @IsString()
+  bio?: string;
+}
 
EOF
)
