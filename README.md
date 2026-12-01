# Organizador de Estudos

Aplicação acadêmica full stack para organizar disciplinas e tarefas de estudo. O frontend React consome uma API Express; os dados são persistidos no MySQL/MariaDB por Prisma ORM 7.10.0.

## Funcionalidades

- Cadastro e login com senha armazenada em hash bcryptjs e JWT com expiração.
- Perfil autenticado somente para leitura.
- CRUD de disciplinas e tarefas, com isolamento por usuário.
- Tarefas com prazo, prioridade, status e disciplina opcional; filtros por status, prioridade e disciplina, pesquisa e ordenação.
- Dashboard, calendário mensal, progresso e configurações locais.
- Modo demonstração identificado na interface; seus dados são temporários e não são enviados à API.

## Tecnologias

- Backend: Node.js 24, Express 5, Prisma ORM/Client 7.10.0, adapter MariaDB, MySQL/MariaDB, Zod, bcryptjs e jsonwebtoken.
- Frontend: React 19, Vite, Tailwind CSS 4, React Router DOM, Axios e Lucide React.

## Estrutura

```text
backend/
  prisma/                 Schema e migrations existentes
  src/controllers/        Camada HTTP
  src/middlewares/        Autenticação, validação e erros
  src/routes/             Rotas REST
  src/services/           Regras de negócio e acesso Prisma
  src/utils/              Prisma, schemas Zod e erros da aplicação
frontend/
  src/components/         Componentes e modais
  src/contexts/           Sessão e dados de estudo
  src/pages/              Login, dashboard e páginas acadêmicas
  src/services/           Cliente Axios e serviços da API
```

## Requisitos e configuração

- Node.js 24.x e npm.
- XAMPP com MySQL/MariaDB iniciado.
- Banco `organizador_estudos` existente, com a migration inicial aplicada.

Não é necessário recriar o banco nem apagar/aplicar novamente migrations já existentes. O backend usa o adapter `@prisma/adapter-mariadb` e a variável `DATABASE_URL`.

1. Instale as dependências:

   ```powershell
   cd backend
   npm install
   if (!(Test-Path .env)) { Copy-Item .env.example .env }
   ```

2. Edite somente o `.env` local do backend com o usuário/senha do MySQL do seu XAMPP. Gere um segredo aleatório para `JWT_SECRET` (mínimo recomendado de 32 caracteres). Não compartilhe nem versione esse arquivo.

   Exemplo de formato para `DATABASE_URL` (substitua usuário e senha pelos valores locais):

   ```text
   mysql://usuario:senha@localhost:3306/organizador_estudos
   ```

3. Gere o Prisma Client e valide a configuração:

   ```powershell
   npm run prisma:generate
   npm run prisma:validate
   ```

   `npm run prisma:migrate` executa somente migrations pendentes; não use `prisma migrate reset` neste projeto.

4. Inicie o backend em desenvolvimento:

   ```powershell
   npm run dev
   ```

   API: `http://localhost:3000`. Verificação do banco: `GET http://localhost:3000/health/db` ou `GET /teste-banco`.

5. Em outro terminal, instale e inicie o frontend:

   ```powershell
   cd frontend
   npm install
   if (!(Test-Path .env.local)) { Copy-Item .env.example .env.local }
   npm run dev
   ```

   O valor padrão de `VITE_API_URL` é `http://localhost:3000`. Ajuste-o em `frontend/.env.local` se necessário. Vite informa a URL da interface ao iniciar.

## Comandos de validação

```powershell
cd backend
npm test
npm run prisma:validate

cd ..\frontend
npm run build
npm run lint
```

## Endpoints

Rotas privadas exigem `Authorization: Bearer <token>`.

| Método | Endpoint | Acesso | Descrição |
| --- | --- | --- | --- |
| `GET` | `/` | Público | Apresentação da API |
| `GET` | `/health/db` | Público | Verifica conexão e tabela de usuários |
| `POST` | `/auth/register` | Público | Cadastro `{ nome, email, senha }` |
| `POST` | `/auth/login` | Público | Login `{ email, senha }`, devolve `{ token, usuario }` |
| `POST` | `/auth/logout` | Token | Logout stateless; o cliente apaga a sessão |
| `GET` | `/usuarios/me` | Token | Perfil sem senha/hash |
| `GET`, `POST` | `/disciplinas` | Token | Listar e criar disciplinas |
| `GET`, `PUT`, `DELETE` | `/disciplinas/:id` | Token | Consultar, editar e excluir disciplina |
| `GET`, `POST` | `/tarefas` | Token | Listar e criar tarefas |
| `GET`, `PUT`, `PATCH`, `DELETE` | `/tarefas/:id` | Token | Consultar, editar, atualizar e excluir tarefa |
| `PATCH` | `/tarefas/:id/status` | Token | Atualizar status `{ status }` |

Filtros de tarefas aceitos em query string: `status`, `prioridade`, `disciplinaId`, `q` e `ordem=asc|desc`.

## Segurança e limitações conhecidas

- O backend nunca retorna senha/hash e verifica a propriedade do recurso antes de ler, editar ou excluir.
- Logout é stateless: remove o token no frontend; tokens já emitidos permanecem válidos até expirarem (padrão: 1 dia). A tela não oferece revogação individual de tokens.
- Preferências visuais são locais. Lembretes/notificações, edição de perfil e troca de senha não estão conectados ao backend.
- Dados do modo demonstração são apenas amostra, têm aviso permanente e não representam registros do banco.
- Para publicar, configure `FRONTEND_URL`, `DATABASE_URL` e `JWT_SECRET` nos segredos do ambiente de hospedagem e use HTTPS.