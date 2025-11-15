 (cd "$(git rev-parse --show-toplevel)" && git apply --3way <<'EOF' 
diff --git a/frontend/app/admin/types.ts b/frontend/app/admin/types.ts
new file mode 100644
index 0000000000000000000000000000000000000000..1723d9c5e5b708d98a8939fb9e965894a0d37145
--- /dev/null
+++ b/frontend/app/admin/types.ts
@@ -0,0 +1,27 @@
+export interface Role {
+  id: string;
+  name: string;
+}
+
+export interface Profile {
+  id: string;
+  firstName: string;
+  lastName: string;
+  bio?: string | null;
+}
+
+export interface User {
+  id: string;
+  email: string;
+  roles: Role[];
+  profile: Profile;
+  createdAt: string;
+}
+
+export interface AuditLog {
+  id: string;
+  action: string;
+  ipAddress?: string | null;
+  createdAt: string;
+  metadata?: Record<string, unknown> | null;
+}
 
EOF
)
