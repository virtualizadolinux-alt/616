 (cd "$(git rev-parse --show-toplevel)" && git apply --3way <<'EOF' 
diff --git a/frontend/app/admin/page.tsx b/frontend/app/admin/page.tsx
new file mode 100644
index 0000000000000000000000000000000000000000..ea45047ef1c591df5182be71317ef561e4815c23
--- /dev/null
+++ b/frontend/app/admin/page.tsx
@@ -0,0 +1,32 @@
+import { getAuditLogs, getUsers } from './data';
+import { UsersTable } from './components/users-table';
+import { AuditLogsTable } from './components/audit-logs-table';
+
+export default async function AdminPage() {
+  const [users, logs] = await Promise.all([getUsers(), getAuditLogs()]);
+
+  return (
+    <div className="mx-auto flex max-w-6xl flex-col gap-10 py-12">
+      <header className="flex flex-col gap-2">
+        <h1 className="text-3xl font-semibold">Painel administrativo</h1>
+        <p className="text-slate-600">
+          Consulte usuários cadastrados, suas funções e registros de auditoria provenientes do backend NestJS.
+        </p>
+      </header>
+
+      <section className="space-y-4">
+        <div className="flex items-center justify-between">
+          <h2 className="text-2xl font-semibold">Usuários</h2>
+        </div>
+        <UsersTable users={users} />
+      </section>
+
+      <section className="space-y-4">
+        <div className="flex items-center justify-between">
+          <h2 className="text-2xl font-semibold">Audit Logs</h2>
+        </div>
+        <AuditLogsTable logs={logs} />
+      </section>
+    </div>
+  );
+}
 
EOF
)
