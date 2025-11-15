 (cd "$(git rev-parse --show-toplevel)" && git apply --3way <<'EOF' 
diff --git a/backend/src/modules/auth/interfaces/tokens.interface.ts b/backend/src/modules/auth/interfaces/tokens.interface.ts
new file mode 100644
index 0000000000000000000000000000000000000000..3dedbadb51b4c7f5233f9d1dc3e73010de251096
--- /dev/null
+++ b/backend/src/modules/auth/interfaces/tokens.interface.ts
@@ -0,0 +1,4 @@
+export interface Tokens {
+  accessToken: string;
+  refreshToken: string;
+}
 
EOF
)
