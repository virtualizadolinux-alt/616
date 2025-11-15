 (cd "$(git rev-parse --show-toplevel)" && git apply --3way <<'EOF' 
diff --git a/backend/src/modules/audit-logs/audit-logs.service.ts b/backend/src/modules/audit-logs/audit-logs.service.ts
new file mode 100644
index 0000000000000000000000000000000000000000..c2ae666acd153533dbb2d146add92c5a1293f2e1
--- /dev/null
+++ b/backend/src/modules/audit-logs/audit-logs.service.ts
@@ -0,0 +1,18 @@
+import { Injectable } from '@nestjs/common';
+import { InjectRepository } from '@nestjs/typeorm';
+import { Repository } from 'typeorm';
+import { AuditLog } from '../../database/entities/audit-log.entity';
+
+@Injectable()
+export class AuditLogsService {
+  constructor(
+    @InjectRepository(AuditLog)
+    private readonly auditLogRepository: Repository<AuditLog>
+  ) {}
+
+  async findAll(): Promise<AuditLog[]> {
+    return this.auditLogRepository.find({
+      order: { createdAt: 'DESC' }
+    });
+  }
+}
 
EOF
)
