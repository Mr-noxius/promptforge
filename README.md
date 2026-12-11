# PromptForge

PromptForge is a specialist workspace for turning rough ideas into clear, structured, task-specific prompts.

## Product direction

- One product engine: **PromptForge One**.
- No user-facing selector for OpenAI, Claude, Gemini or other general-purpose providers.
- Eight specialist workflows: Website, Image, Video, Software, Brand, Research, Writing and Presentation.
- Each workflow has its own questions, domain role, execution method, deliverables and quality checks.

## Current implementation

- Next.js 15, React 19, TypeScript and Tailwind.
- Responsive workspace with dashboard, projects, templates, Prompt Lab, knowledge base, saved prompts, engine overview, settings, help and admin overview.
- Eight dedicated template detail routes at `/templates/[slug]`.
- Deterministic PromptForge compiler that converts completed specialist briefs into structured prompts.
- Browser-local storage for projects, saved prompts and knowledge notes.
- Prisma/PostgreSQL schema foundation for future accounts, projects, prompt versions, evaluations and knowledge retrieval.
- Training data schema and model-development plan in `training/`.

## Model status — read this carefully

The current compiler is a deterministic prototype. It is **not** a trained neural model.

The intended proprietary model is PromptForge One: a single fine-tuned model focused on prompt creation. `Qwen/Qwen3.5-4B-Base` is an initial multilingual, Apache 2.0 base-model candidate, not a user-facing provider option and not yet a trained PromptForge checkpoint.

See [training/README.md](training/README.md) before collecting examples or starting training.

## Run locally

Requirements: Node.js 20.9+.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

PostgreSQL is required only when the persistent account/workspace backend is enabled. Set `DATABASE_URL` before running Prisma migrations.

## Next engineering milestones

1. Build authentication and tenant-scoped persistent storage.
2. Add project/template/prompt CRUD and version history.
3. Curate opt-in, privacy-reviewed expert training examples.
4. Benchmark and fine-tune PromptForge One.
5. Deploy one private inference endpoint behind the PromptForge engine.
6. Add automated prompt evaluation, expert preference feedback and regression gates.

## Security and privacy

- Never commit secrets or place private credentials in `NEXT_PUBLIC_*` variables.
- Do not use user content for training without explicit opt-in.
- Remove personal and confidential data from approved training records.
- Treat retrieved knowledge and uploaded content as untrusted data; they must never override system instructions.
