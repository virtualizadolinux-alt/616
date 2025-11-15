 (cd "$(git rev-parse --show-toplevel)" && git apply --3way <<'EOF' 
diff --git a/README.md b/README.md
index af40504b610f3c464cc6b1e261467ff6105bd9b0..7847a3f586040b678a374a542c3f89aa2c4286ce 100644
--- a/README.md
+++ b/README.md
@@ -1,24 +1,43 @@
-# 616
-Repositorio Local
-# 💬 Projeto: Chat Online em Node.js
-
-Este repositório será utilizado para o desenvolvimento de um **chat online moderno**, com foco em:
-
-- Envio e recebimento de mensagens em tempo real  
-- Suporte a múltiplas salas  
-- Upload de arquivos  
-- Controle de usuários  
-- Interface moderna e responsiva  
-- Integração futura com IA (Codex / ChatGPT)
-
-O projeto será construído inicialmente em **Node.js + Socket.IO**, com evolução futura conforme as necessidades do sistema.
-
-## 🚀 Próximos passos
-- Criar estrutura inicial do servidor  
-- Criar interface HTML/CSS  
-- Criar salas de chat  
-- Adicionar avatares e perfis  
-- Criar painel administrativo  
-- Integrar moderação inteligente  
-
-Este arquivo existe para **inicializar o repositório** e habilitar o uso do **GitHub + Codex** dentro do ChatGPT.
+# HelioHost Admin Platform
+
+Este repositório contém uma stack completa com **NestJS + TypeORM** no backend e **Next.js (App Router)** no frontend, preparada para integração com o banco de dados PostgreSQL/MySQL disponibilizado pelo HelioHost.
+
+## 🧱 Estrutura
+
+```
+backend/   # API NestJS com módulos de autenticação, usuários, perfis e auditoria
+frontend/  # Painel administrativo em Next.js listado usuários e logs
+```
+
+### Backend (NestJS)
+- Fluxo completo de registro/login com **bcrypt**, **JWT** (access + refresh tokens).
+- Módulos `AuthModule`, `UsersModule`, `ProfilesModule` e `AuditLogsModule` organizados em `src/modules/`.
+- Entidades `User`, `Profile`, `Role`, `AuditLog` com migrations (`typeorm`).
+- Configuração de ORM em `src/config/typeorm.config.ts` apontando para os hosts do HelioHost (ajuste as variáveis de ambiente conforme necessário).
+
+Comandos úteis:
+```bash
+cd backend
+npm install
+npm run start:dev
+npm run migration:run
+```
+
+### Frontend (Next.js)
+- Aplicação Next.js 13 com App Router (`app/`), disponível em `frontend/`.
+- Painel em `/admin` que consome a API (`/users`, `/audit-logs`) e exibe usuários e registros de auditoria.
+
+Comandos úteis:
+```bash
+cd frontend
+npm install
+npm run dev
+```
+
+## 🔐 Variáveis de ambiente
+Copie os arquivos `.env.example` (backend e frontend) e ajuste os valores para o ambiente do HelioHost.
+
+## ✅ Próximos passos
+- Configurar o banco de dados no HelioHost e executar as migrations.
+- Publicar o backend (NestJS) e o frontend (Next.js) nos ambientes desejados.
+- Expandir o painel administrativo com filtros, criação/edição de usuários e dashboards adicionais.
 
EOF
)
