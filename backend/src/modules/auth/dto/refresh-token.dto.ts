 (cd "$(git rev-parse --show-toplevel)" && git apply --3way <<'EOF' 
diff --git a/backend/src/modules/auth/dto/refresh-token.dto.ts b/backend/src/modules/auth/dto/refresh-token.dto.ts
new file mode 100644
index 0000000000000000000000000000000000000000..752ff4faf3b9c8f6e6631fb4d7edd0db8db523f9
--- /dev/null
+++ b/backend/src/modules/auth/dto/refresh-token.dto.ts
@@ -0,0 +1,6 @@
+import { IsString } from 'class-validator';
+
+export class RefreshTokenDto {
+  @IsString()
+  refreshToken!: string;
+}
 
EOF
)
