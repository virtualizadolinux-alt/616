 (cd "$(git rev-parse --show-toplevel)" && git apply --3way <<'EOF' 
diff --git a/frontend/app/admin/data.ts b/frontend/app/admin/data.ts
new file mode 100644
index 0000000000000000000000000000000000000000..92edf38a57809333c5170fee713df3e07bde0596
--- /dev/null
+++ b/frontend/app/admin/data.ts
@@ -0,0 +1,23 @@
+import { AuditLog, User } from './types';
+
+const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
+
+async function fetchJSON<T>(endpoint: string): Promise<T> {
+  const res = await fetch(`${API_URL}${endpoint}`, {
+    next: { revalidate: 60 }
+  });
+
+  if (!res.ok) {
+    throw new Error(`Failed to fetch ${endpoint}: ${res.status}`);
+  }
+
+  return res.json() as Promise<T>;
+}
+
+export async function getUsers(): Promise<User[]> {
+  return fetchJSON<User[]>('/users');
+}
+
+export async function getAuditLogs(): Promise<AuditLog[]> {
+  return fetchJSON<AuditLog[]>('/audit-logs');
+}
 
EOF
)
