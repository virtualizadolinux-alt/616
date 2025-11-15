 (cd "$(git rev-parse --show-toplevel)" && git apply --3way <<'EOF' 
diff --git a/frontend/app/admin/components/users-table.tsx b/frontend/app/admin/components/users-table.tsx
new file mode 100644
index 0000000000000000000000000000000000000000..881c8a6fe5baba10e3145b77c73218a87743cc26
--- /dev/null
+++ b/frontend/app/admin/components/users-table.tsx
@@ -0,0 +1,37 @@
+import { User } from '../types';
+
+interface UsersTableProps {
+  users: User[];
+}
+
+export function UsersTable({ users }: UsersTableProps) {
+  return (
+    <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white shadow-sm">
+      <table>
+        <thead>
+          <tr>
+            <th>Email</th>
+            <th>Nome</th>
+            <th>Funções</th>
+            <th>Criado em</th>
+          </tr>
+        </thead>
+        <tbody>
+          {users.map((user) => (
+            <tr key={user.id}>
+              <td>{user.email}</td>
+              <td>
+                {user.profile ? `${user.profile.firstName} ${user.profile.lastName}` : '—'}
+              </td>
+              <td>{user.roles?.map((role) => role.name).join(', ') || '—'}</td>
+              <td>{new Date(user.createdAt).toLocaleString('pt-BR')}</td>
+            </tr>
+          ))}
+        </tbody>
+      </table>
+      {users.length === 0 && (
+        <p className="p-4 text-center text-sm text-slate-500">Nenhum usuário encontrado.</p>
+      )}
+    </div>
+  );
+}
 
EOF
)
