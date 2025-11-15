 (cd "$(git rev-parse --show-toplevel)" && git apply --3way <<'EOF' 
diff --git a/backend/src/modules/auth/auth.controller.ts b/backend/src/modules/auth/auth.controller.ts
new file mode 100644
index 0000000000000000000000000000000000000000..a528712c8e9c236a96bbc64d43f597dba03545a2
--- /dev/null
+++ b/backend/src/modules/auth/auth.controller.ts
@@ -0,0 +1,28 @@
+import { Body, Controller, Post, Req } from '@nestjs/common';
+import { AuthService } from './auth.service';
+import { RegisterDto } from './dto/register.dto';
+import { LoginDto } from './dto/login.dto';
+import { RefreshTokenDto } from './dto/refresh-token.dto';
+import { Tokens } from './interfaces/tokens.interface';
+import { Request } from 'express';
+
+@Controller('auth')
+export class AuthController {
+  constructor(private readonly authService: AuthService) {}
+
+  @Post('register')
+  async register(@Body() dto: RegisterDto, @Req() req: Request): Promise<Tokens> {
+    return this.authService.register(dto, req.ip);
+  }
+
+  @Post('login')
+  async login(@Body() dto: LoginDto, @Req() req: Request): Promise<Tokens> {
+    return this.authService.login(dto, req.ip);
+  }
+
+  @Post('refresh')
+  async refresh(@Body() dto: RefreshTokenDto, @Req() req: Request): Promise<Tokens> {
+    const payload = await this.authService.validateRefreshToken(dto);
+    return this.authService.refresh(payload.sub, dto.refreshToken, req.ip);
+  }
+}
 
EOF
)
