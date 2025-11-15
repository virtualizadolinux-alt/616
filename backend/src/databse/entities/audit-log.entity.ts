 (cd "$(git rev-parse --show-toplevel)" && git apply --3way <<'EOF' 
diff --git a/backend/src/database/entities/audit-log.entity.ts b/backend/src/database/entities/audit-log.entity.ts
new file mode 100644
index 0000000000000000000000000000000000000000..d4ada610a350c5ba5654500f009bf9ee03b3592d
--- /dev/null
+++ b/backend/src/database/entities/audit-log.entity.ts
@@ -0,0 +1,23 @@
+import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
+import { User } from './user.entity';
+
+@Entity({ name: 'audit_logs' })
+export class AuditLog {
+  @PrimaryGeneratedColumn('uuid')
+  id!: string;
+
+  @Column()
+  action!: string;
+
+  @Column({ name: 'ip_address', nullable: true })
+  ipAddress?: string;
+
+  @Column({ type: 'json', nullable: true })
+  metadata?: Record<string, any> | null;
+
+  @ManyToOne(() => User, (user) => user.auditLogs, { nullable: true })
+  user?: User | null;
+
+  @CreateDateColumn({ name: 'created_at' })
+  createdAt!: Date;
+}
 
EOF
)
