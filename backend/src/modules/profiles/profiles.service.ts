 (cd "$(git rev-parse --show-toplevel)" && git apply --3way <<'EOF' 
diff --git a/backend/src/modules/profiles/profiles.service.ts b/backend/src/modules/profiles/profiles.service.ts
new file mode 100644
index 0000000000000000000000000000000000000000..1e3161f8624d420d91f7efb3cb798eb03d36b5dc
--- /dev/null
+++ b/backend/src/modules/profiles/profiles.service.ts
@@ -0,0 +1,31 @@
+import { Injectable, NotFoundException } from '@nestjs/common';
+import { InjectRepository } from '@nestjs/typeorm';
+import { Repository } from 'typeorm';
+import { Profile } from '../../database/entities/profile.entity';
+import { UpdateProfileDto } from './dto/update-profile.dto';
+
+@Injectable()
+export class ProfilesService {
+  constructor(
+    @InjectRepository(Profile)
+    private readonly profilesRepository: Repository<Profile>
+  ) {}
+
+  async findById(id: string): Promise<Profile> {
+    const profile = await this.profilesRepository.findOne({ where: { id } });
+    if (!profile) {
+      throw new NotFoundException('Profile not found');
+    }
+    return profile;
+  }
+
+  async update(id: string, dto: UpdateProfileDto): Promise<Profile> {
+    const profile = await this.findById(id);
+    Object.assign(profile, dto);
+    return this.profilesRepository.save(profile);
+  }
+
+  async findAll(): Promise<Profile[]> {
+    return this.profilesRepository.find({ order: { createdAt: 'DESC' } });
+  }
+}
 
EOF
)
