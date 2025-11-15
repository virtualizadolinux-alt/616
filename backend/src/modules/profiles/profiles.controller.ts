 (cd "$(git rev-parse --show-toplevel)" && git apply --3way <<'EOF' 
diff --git a/backend/src/modules/profiles/profiles.controller.ts b/backend/src/modules/profiles/profiles.controller.ts
new file mode 100644
index 0000000000000000000000000000000000000000..1d58180581a33914ad2f6666780c844999e84a9f
--- /dev/null
+++ b/backend/src/modules/profiles/profiles.controller.ts
@@ -0,0 +1,24 @@
+import { Body, Controller, Get, Param, Patch } from '@nestjs/common';
+import { ProfilesService } from './profiles.service';
+import { Profile } from '../../database/entities/profile.entity';
+import { UpdateProfileDto } from './dto/update-profile.dto';
+
+@Controller('profiles')
+export class ProfilesController {
+  constructor(private readonly profilesService: ProfilesService) {}
+
+  @Get()
+  async findAll(): Promise<Profile[]> {
+    return this.profilesService.findAll();
+  }
+
+  @Get(':id')
+  async findOne(@Param('id') id: string): Promise<Profile> {
+    return this.profilesService.findById(id);
+  }
+
+  @Patch(':id')
+  async update(@Param('id') id: string, @Body() dto: UpdateProfileDto): Promise<Profile> {
+    return this.profilesService.update(id, dto);
+  }
+}
 
EOF
)
