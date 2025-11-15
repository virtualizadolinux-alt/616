 (cd "$(git rev-parse --show-toplevel)" && git apply --3way <<'EOF' 
diff --git a/backend/src/modules/profiles/profiles.module.ts b/backend/src/modules/profiles/profiles.module.ts
new file mode 100644
index 0000000000000000000000000000000000000000..dd91d4130271928b8deba409c4d6fa4bb48c54a9
--- /dev/null
+++ b/backend/src/modules/profiles/profiles.module.ts
@@ -0,0 +1,13 @@
+import { Module } from '@nestjs/common';
+import { TypeOrmModule } from '@nestjs/typeorm';
+import { ProfilesController } from './profiles.controller';
+import { ProfilesService } from './profiles.service';
+import { Profile } from '../../database/entities/profile.entity';
+
+@Module({
+  imports: [TypeOrmModule.forFeature([Profile])],
+  controllers: [ProfilesController],
+  providers: [ProfilesService],
+  exports: [ProfilesService]
+})
+export class ProfilesModule {}
 
EOF
)
