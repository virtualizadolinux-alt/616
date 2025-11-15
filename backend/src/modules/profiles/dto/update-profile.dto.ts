 (cd "$(git rev-parse --show-toplevel)" && git apply --3way <<'EOF' 
diff --git a/backend/src/modules/profiles/dto/update-profile.dto.ts b/backend/src/modules/profiles/dto/update-profile.dto.ts
new file mode 100644
index 0000000000000000000000000000000000000000..c3596566c530a2f13d42f809dbf82112222e5aa6
--- /dev/null
+++ b/backend/src/modules/profiles/dto/update-profile.dto.ts
@@ -0,0 +1,15 @@
+import { IsOptional, IsString } from 'class-validator';
+
+export class UpdateProfileDto {
+  @IsOptional()
+  @IsString()
+  firstName?: string;
+
+  @IsOptional()
+  @IsString()
+  lastName?: string;
+
+  @IsOptional()
+  @IsString()
+  bio?: string;
+}
 
EOF
)
