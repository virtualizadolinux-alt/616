 (cd "$(git rev-parse --show-toplevel)" && git apply --3way <<'EOF' 
diff --git a/backend/src/database/entities/role.entity.ts b/backend/src/database/entities/role.entity.ts
new file mode 100644
index 0000000000000000000000000000000000000000..4f3f5a5b1e485cd56eec47a0a67245d1baaa4be5
--- /dev/null
+++ b/backend/src/database/entities/role.entity.ts
@@ -0,0 +1,17 @@
+import { Column, Entity, ManyToMany, PrimaryGeneratedColumn } from 'typeorm';
+import { User } from './user.entity';
+
+@Entity({ name: 'roles' })
+export class Role {
+  @PrimaryGeneratedColumn('uuid')
+  id!: string;
+
+  @Column({ unique: true })
+  name!: string;
+
+  @Column({ nullable: true })
+  description?: string;
+
+  @ManyToMany(() => User, (user) => user.roles)
+  users!: User[];
+}
 
EOF
)
