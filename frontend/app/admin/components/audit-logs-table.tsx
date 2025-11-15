 (cd "$(git rev-parse --show-toplevel)" && git apply --3way <<'EOF' 
diff --git a/frontend/app/admin/components/audit-logs-table.tsx b/frontend/app/admin/components/audit-logs-table.tsx
new file mode 100644
index 0000000000000000000000000000000000000000..50f28e7ce1f7b9ce447944debf9f961ee788c613
--- /dev/null
+++ b/frontend/app/admin/components/audit-logs-table.tsx
@@ -0,0 +1,39 @@
+import { AuditLog } from '../types';
+
+interface AuditLogsTableProps {
+  logs: AuditLog[];
+}
+
+export function AuditLogsTable({ logs }: AuditLogsTableProps) {
+  return (
+    <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white shadow-sm">
+      <table>
+        <thead>
+          <tr>
+            <th>Ação</th>
+            <th>IP</th>
+            <th>Data</th>
+            <th>Metadados</th>
+          </tr>
+        </thead>
+        <tbody>
+          {logs.map((log) => (
+            <tr key={log.id}>
+              <td>{log.action}</td>
+              <td>{log.ipAddress ?? '—'}</td>
+              <td>{new Date(log.createdAt).toLocaleString('pt-BR')}</td>
+              <td>
+                <pre className="max-w-md overflow-x-auto whitespace-pre-wrap text-xs text-slate-600">
+                  {log.metadata ? JSON.stringify(log.metadata, null, 2) : '—'}
+                </pre>
+              </td>
+            </tr>
+          ))}
+        </tbody>
+      </table>
+      {logs.length === 0 && (
+        <p className="p-4 text-center text-sm text-slate-500">Nenhum registro de auditoria disponível.</p>
+      )}
+    </div>
+  );
+}
 
EOF
)
