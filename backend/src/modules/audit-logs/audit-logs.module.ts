 (cd "$(git rev-parse --show-toplevel)" && git apply --3way <<'EOF' 
diff --git a/backend/src/modules/audit-logs/audit-logs.module.ts b/backend/src/modules/audit-logs/audit-logs.module.ts
new file mode 100644
index 0000000000000000000000000000000000000000..dbc737999924345da05bdf22a70192ed909d0dba
--- /dev/null
+++ b/backend/src/modules/audit-logs/audit-logs.module.ts
@@ -0,0 +1,13 @@
+import { Module } from '@nestjs/common';
+import { TypeOrmModule } from '@nestjs/typeorm';
+import { AuditLogsService } from './audit-logs.service';
+import { AuditLogsController } from './audit-logs.controller';
+import { AuditLog } from '../../database/entities/audit-log.entity';
+
+@Module({
+  imports: [TypeOrmModule.forFeature([AuditLog])],
+  controllers: [AuditLogsController],
+  providers: [AuditLogsService],
+  exports: [AuditLogsService]
+})
+export class AuditLogsModule {}
 
EOF
)
