# PromptForge

Universal AI prompt-building workspace. V1 foundation: responsive dashboard, template entry points, Prisma data model and server-side multi-provider configuration.

## Requirements
- Node.js 20.9+
- PostgreSQL 15+ (pgvector extension enabled for semantic retrieval)
- API key for at least one supported provider when generation endpoints are added

## Run locally
```bash
cp .env.example .env
npm install
npx prisma generate
npm run dev
```
Open http://localhost:3000.

Set `DATABASE_URL` before running migrations:
```bash
npx prisma migrate dev --name init
```

## Current scope
- Responsive SaaS dashboard interface
- Project/template navigation shell
- Prisma data model for users, projects, templates, prompt versions, evaluations, models and knowledge sources
- SQL migration enabling pgvector
- Server-only provider registry/configuration
- Basic health and template APIs

## Next milestones
1. Add authentication and tenant-scoped database access.
2. Implement project CRUD and template registry APIs.
3. Add provider adapters and structured prompt generation.
4. Add interview flow, prompt editor, history and evaluations.
5. Add ingestion and pgvector retrieval with source provenance.

## Security
Provider keys belong only in server environment variables. Never prefix provider secrets with `NEXT_PUBLIC_`. Retrieved knowledge must be treated as untrusted input and must not override system instructions.
