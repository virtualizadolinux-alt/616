 (cd "$(git rev-parse --show-toplevel)" && git apply --3way <<'EOF' 
diff --git a/backend/src/database/entities/profile.entity.ts b/backend/src/database/entities/profile.entity.ts
new file mode 100644
index 0000000000000000000000000000000000000000..94e8b94a96648d4dcd4cfc3a995644d5ad5a96fc
--- /dev/null
+++ b/backend/src/database/entities/profile.entity.ts
@@ -0,0 +1,26 @@
+import { Column, CreateDateColumn, Entity, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
+import { User } from './user.entity';
+
+@Entity({ name: 'profiles' })
+export class Profile {
+  @PrimaryGeneratedColumn('uuid')
+  id!: string;
+
+  @Column({ name: 'first_name' })
+  firstName!: string;
+
+  @Column({ name: 'last_name' })
+  lastName!: string;
+
+  @Column({ nullable: true })
+  bio?: string;
+
+  @OneToOne(() => User, (user) => user.profile)
+  user!: User;
+
+  @CreateDateColumn({ name: 'created_at' })
+  createdAt!: Date;
+
+  @UpdateDateColumn({ name: 'updated_at' })
+  updatedAt!: Date;
+}
 
EOF
)
