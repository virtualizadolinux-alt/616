 (cd "$(git rev-parse --show-toplevel)" && git apply --3way <<'EOF' 
diff --git a/backend/src/modules/auth/interfaces/jwt-payload.interface.ts b/backend/src/modules/auth/interfaces/jwt-payload.interface.ts
new file mode 100644
index 0000000000000000000000000000000000000000..ab2f29b8c8a25cc11c2e3df37c1aeb0915a9c0c0
--- /dev/null
+++ b/backend/src/modules/auth/interfaces/jwt-payload.interface.ts
@@ -0,0 +1,5 @@
+export interface JwtPayload {
+  sub: string;
+  email: string;
+  roles: string[];
+}
 
EOF
)
