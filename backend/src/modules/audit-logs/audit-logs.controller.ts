 (cd "$(git rev-parse --show-toplevel)" && git apply --3way <<'EOF' 
diff --git a/backend/src/modules/audit-logs/audit-logs.controller.ts b/backend/src/modules/audit-logs/audit-logs.controller.ts
new file mode 100644
index 0000000000000000000000000000000000000000..fe0d8aa6cf95dceee3160db658470f7470e86466
--- /dev/null
+++ b/backend/src/modules/audit-logs/audit-logs.controller.ts
@@ -0,0 +1,22 @@
+import { Controller, Get } from '@nestjs/common';
+import { AuditLogsService } from './audit-logs.service';
+import { AuditLog } from '../../database/entities/audit-log.entity';
+
+type SafeAuditLog = Pick<AuditLog, 'id' | 'action' | 'ipAddress' | 'metadata' | 'createdAt'>;
+
+@Controller('audit-logs')
+export class AuditLogsController {
+  constructor(private readonly auditLogsService: AuditLogsService) {}
+
+  @Get()
+  async findAll(): Promise<SafeAuditLog[]> {
+    const logs = await this.auditLogsService.findAll();
+    return logs.map(({ id, action, ipAddress, metadata, createdAt }) => ({
+      id,
+      action,
+      ipAddress,
+      metadata,
+      createdAt
+    }));
+  }
+}
 
EOF
)
