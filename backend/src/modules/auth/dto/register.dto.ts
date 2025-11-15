 (cd "$(git rev-parse --show-toplevel)" && git apply --3way <<'EOF' 
diff --git a/backend/src/modules/auth/dto/register.dto.ts b/backend/src/modules/auth/dto/register.dto.ts
new file mode 100644
index 0000000000000000000000000000000000000000..6fe3ee63e046a0a8842b8d32f7c494cc3af700df
--- /dev/null
+++ b/backend/src/modules/auth/dto/register.dto.ts
@@ -0,0 +1,22 @@
+import { IsEmail, IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';
+
+export class RegisterDto {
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
