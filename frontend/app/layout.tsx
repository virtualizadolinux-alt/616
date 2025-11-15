 (cd "$(git rev-parse --show-toplevel)" && git apply --3way <<'EOF' 
diff --git a/frontend/app/layout.tsx b/frontend/app/layout.tsx
new file mode 100644
index 0000000000000000000000000000000000000000..3aade42233c5ccef58c20edd419773464aec547d
--- /dev/null
+++ b/frontend/app/layout.tsx
@@ -0,0 +1,12 @@
+import './globals.css';
+import { ReactNode } from 'react';
+
+export default function RootLayout({ children }: { children: ReactNode }) {
+  return (
+    <html lang="en">
+      <body>
+        <main className="min-h-screen bg-slate-50 text-slate-900">{children}</main>
+      </body>
+    </html>
+  );
+}
 
EOF
)
