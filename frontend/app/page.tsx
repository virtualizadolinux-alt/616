 (cd "$(git rev-parse --show-toplevel)" && git apply --3way <<'EOF' 
diff --git a/frontend/app/page.tsx b/frontend/app/page.tsx
new file mode 100644
index 0000000000000000000000000000000000000000..c189d3e3e83b185c6c3cd2f93970f994b1dc11ca
--- /dev/null
+++ b/frontend/app/page.tsx
@@ -0,0 +1,18 @@
+import Link from 'next/link';
+
+export default function HomePage() {
+  return (
+    <section className="mx-auto flex min-h-screen max-w-4xl flex-col items-center justify-center gap-6 text-center">
+      <h1 className="text-4xl font-bold">HelioHost Admin Portal</h1>
+      <p className="max-w-2xl text-lg text-slate-600">
+        Utilize o painel administrativo para gerenciar usuários, perfis e auditar atividades da plataforma.
+      </p>
+      <Link
+        href="/admin"
+        className="rounded-md bg-blue-600 px-6 py-3 font-semibold text-white shadow hover:bg-blue-500"
+      >
+        Acessar painel administrativo
+      </Link>
+    </section>
+  );
+}
 
EOF
)
