 (cd "$(git rev-parse --show-toplevel)" && git apply --3way <<'EOF' 
diff --git a/backend/src/database/migrations/1680000000000-InitSchema.ts b/backend/src/database/migrations/1680000000000-InitSchema.ts
new file mode 100644
index 0000000000000000000000000000000000000000..72b90917e519b957be475d7bd55e9c28ccec390e
--- /dev/null
+++ b/backend/src/database/migrations/1680000000000-InitSchema.ts
@@ -0,0 +1,35 @@
+import { MigrationInterface, QueryRunner } from 'typeorm';
+
+export class InitSchema1680000000000 implements MigrationInterface {
+  name = 'InitSchema1680000000000';
+
+  public async up(queryRunner: QueryRunner): Promise<void> {
+    await queryRunner.query('CREATE EXTENSION IF NOT EXISTS "uuid-ossp"');
+    await queryRunner.query(`CREATE TABLE "roles" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "name" character varying NOT NULL, "description" character varying, CONSTRAINT "UQ_roles_name" UNIQUE ("name"), CONSTRAINT "PK_roles_id" PRIMARY KEY ("id"))`);
+    await queryRunner.query(`CREATE TABLE "profiles" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "first_name" character varying NOT NULL, "last_name" character varying NOT NULL, "bio" character varying, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_profiles_id" PRIMARY KEY ("id"))`);
+    await queryRunner.query(`CREATE TABLE "users" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "email" character varying NOT NULL, "password" character varying NOT NULL, "refresh_token" character varying, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "profileId" uuid, CONSTRAINT "UQ_users_email" UNIQUE ("email"), CONSTRAINT "REL_users_profile" UNIQUE ("profileId"), CONSTRAINT "PK_users_id" PRIMARY KEY ("id"))`);
+    await queryRunner.query(`CREATE TABLE "audit_logs" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "action" character varying NOT NULL, "ip_address" character varying, "metadata" json, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "userId" uuid, CONSTRAINT "PK_audit_logs_id" PRIMARY KEY ("id"))`);
+    await queryRunner.query(`CREATE TABLE "user_roles" ("usersId" uuid NOT NULL, "rolesId" uuid NOT NULL, CONSTRAINT "PK_user_roles" PRIMARY KEY ("usersId", "rolesId"))`);
+    await queryRunner.query(`CREATE INDEX "IDX_user_roles_user" ON "user_roles" ("usersId")`);
+    await queryRunner.query(`CREATE INDEX "IDX_user_roles_role" ON "user_roles" ("rolesId")`);
+    await queryRunner.query(`ALTER TABLE "users" ADD CONSTRAINT "FK_users_profile" FOREIGN KEY ("profileId") REFERENCES "profiles"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
+    await queryRunner.query(`ALTER TABLE "audit_logs" ADD CONSTRAINT "FK_audit_logs_user" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE NO ACTION`);
+    await queryRunner.query(`ALTER TABLE "user_roles" ADD CONSTRAINT "FK_user_roles_user" FOREIGN KEY ("usersId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
+    await queryRunner.query(`ALTER TABLE "user_roles" ADD CONSTRAINT "FK_user_roles_role" FOREIGN KEY ("rolesId") REFERENCES "roles"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
+  }
+
+  public async down(queryRunner: QueryRunner): Promise<void> {
+    await queryRunner.query(`ALTER TABLE "user_roles" DROP CONSTRAINT "FK_user_roles_role"`);
+    await queryRunner.query(`ALTER TABLE "user_roles" DROP CONSTRAINT "FK_user_roles_user"`);
+    await queryRunner.query(`ALTER TABLE "audit_logs" DROP CONSTRAINT "FK_audit_logs_user"`);
+    await queryRunner.query(`ALTER TABLE "users" DROP CONSTRAINT "FK_users_profile"`);
+    await queryRunner.query(`DROP INDEX "public"."IDX_user_roles_role"`);
+    await queryRunner.query(`DROP INDEX "public"."IDX_user_roles_user"`);
+    await queryRunner.query(`DROP TABLE "user_roles"`);
+    await queryRunner.query(`DROP TABLE "audit_logs"`);
+    await queryRunner.query(`DROP TABLE "users"`);
+    await queryRunner.query(`DROP TABLE "profiles"`);
+    await queryRunner.query(`DROP TABLE "roles"`);
+    await queryRunner.query('DROP EXTENSION IF EXISTS "uuid-ossp"');
+  }
+}
 
EOF
)
