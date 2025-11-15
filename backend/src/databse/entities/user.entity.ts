 (cd "$(git rev-parse --show-toplevel)" && git apply --3way <<'EOF' 
diff --git a/backend/src/database/entities/user.entity.ts b/backend/src/database/entities/user.entity.ts
new file mode 100644
index 0000000000000000000000000000000000000000..c83b35da0f02d5b5d3ac22c9d9b855c85a6bd464
--- /dev/null
+++ b/backend/src/database/entities/user.entity.ts
@@ -0,0 +1,50 @@
+import {
+  Column,
+  CreateDateColumn,
+  Entity,
+  JoinColumn,
+  ManyToMany,
+  OneToOne,
+  PrimaryGeneratedColumn,
+  UpdateDateColumn,
+  JoinTable,
+  OneToMany
+} from 'typeorm';
+import { Profile } from './profile.entity';
+import { Role } from './role.entity';
+import { AuditLog } from './audit-log.entity';
+
+@Entity({ name: 'users' })
+export class User {
+  @PrimaryGeneratedColumn('uuid')
+  id!: string;
+
+  @Column({ unique: true })
+  email!: string;
+
+  @Column()
+  password!: string;
+
+  @Column({ name: 'refresh_token', nullable: true })
+  currentHashedRefreshToken?: string | null;
+
+  @OneToOne(() => Profile, (profile) => profile.user, {
+    cascade: true,
+    eager: true
+  })
+  @JoinColumn()
+  profile!: Profile;
+
+  @ManyToMany(() => Role, (role) => role.users, { eager: true })
+  @JoinTable({ name: 'user_roles' })
+  roles!: Role[];
+
+  @OneToMany(() => AuditLog, (log) => log.user)
+  auditLogs!: AuditLog[];
+
+  @CreateDateColumn({ name: 'created_at' })
+  createdAt!: Date;
+
+  @UpdateDateColumn({ name: 'updated_at' })
+  updatedAt!: Date;
+}
 
EOF
)
