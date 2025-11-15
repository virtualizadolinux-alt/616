 (cd "$(git rev-parse --show-toplevel)" && git apply --3way <<'EOF' 
diff --git a/backend/src/config/typeorm.config.ts b/backend/src/config/typeorm.config.ts
new file mode 100644
index 0000000000000000000000000000000000000000..cf7d5777d395144401d018725f1d1933a9dde7b8
--- /dev/null
+++ b/backend/src/config/typeorm.config.ts
@@ -0,0 +1,25 @@
+import { ConfigService } from '@nestjs/config';
+import { DataSource, DataSourceOptions } from 'typeorm';
+import { AuditLog } from '../database/entities/audit-log.entity';
+import { Role } from '../database/entities/role.entity';
+import { User } from '../database/entities/user.entity';
+import { Profile } from '../database/entities/profile.entity';
+
+const configService = new ConfigService();
+
+export const typeOrmConfig: DataSourceOptions = {
+  type: 'postgres',
+  host: configService.get('DB_HOST', 'heliohost-db-host'),
+  port: parseInt(configService.get('DB_PORT', '5432'), 10),
+  username: configService.get('DB_USER', 'helio_user'),
+  password: configService.get('DB_PASSWORD', 'helio_password'),
+  database: configService.get('DB_NAME', 'helio_database'),
+  synchronize: false,
+  logging: true,
+  entities: [User, Profile, Role, AuditLog],
+  migrations: ['src/database/migrations/*.ts']
+};
+
+const dataSource = new DataSource(typeOrmConfig);
+
+export default dataSource;
 
EOF
)
