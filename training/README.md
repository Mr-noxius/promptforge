# PromptForge One — model development

## Product definition

PromptForge One is the single specialist model behind PromptForge. It is not a general-purpose chatbot and users do not select a provider. Its job is to transform an outcome, rough brief and relevant context into a high-quality, task-specific prompt.

The public product contract stays stable even when the internal model is upgraded.

## Current status

- The application has eight specialist prompt blueprints and a deterministic compiler.
- The compiler validates required intake fields and produces a structured prompt.
- There is no trained PromptForge One checkpoint or inference endpoint yet.
- Do not label the current compiler as a trained AI model.

## Proposed base checkpoint

Initial candidate: `Qwen/Qwen3.5-4B-Base`.

Reasons to benchmark it:
- Open weights with an Apache 2.0 license.
- Model card states support for 201 languages and dialects.
- A base checkpoint is intended for fine-tuning and supports LoRA-style adaptation.

This is a candidate, not a final model choice. Compare it against at least one other permissively licensed multilingual base model on the PromptForge benchmark before training. The user-facing app must never expose the base-model choice.

## Model behavior

Input:
- User's desired outcome and raw brief.
- Selected specialist template slug.
- Answers to the template's domain-specific questions.
- Optional project context and user-approved knowledge references.
- Locale and output constraints.

Structured output:
- Intent summary.
- Missing-information analysis and concise clarification questions.
- Explicit assumptions.
- Final structured prompt.
- Quality report with rubric dimensions and reasons.
- Template/version provenance.

The model must preserve the user's intent, avoid inventing missing facts, and ask questions only when missing information materially changes the result.

## Training data format

Each JSONL record follows `dataset.schema.json`.

A record should contain:
- A realistic user brief and template context.
- A human-reviewed target prompt.
- Domain and language labels.
- Rubric scores for intent preservation, specificity, completeness, consistency, actionability and constraint coverage.
- Provenance, review status and explicit permission for training use.

Never ingest user prompts, uploaded documents or private project context into training by default. Require explicit opt-in and strip personal or confidential data before curation.

## Training plan

1. **Benchmark first:** create a held-out test set covering all eight template families and Dutch/English prompts. Measure intent preservation, completeness, hallucinated assumptions, contradiction rate and expert preference.
2. **Supervised fine-tuning:** train a QLoRA adapter on expert-reviewed brief → structured prompt pairs. Keep evaluation examples out of training.
3. **Preference optimization:** collect expert comparisons between candidate prompts and use preference tuning only after reliable pairwise labels exist.
4. **Regression gate:** every release must beat the deterministic compiler and previous model on the held-out benchmark without reducing any critical domain score.
5. **Serve one endpoint:** package the approved checkpoint behind a private inference service. PromptForge calls that service through one internal engine interface; users never choose a vendor or model.

## Release gates

- No training before consent/provenance validation.
- No release based only on training loss.
- No silent degradation in any specialist workflow.
- Version every checkpoint, dataset snapshot, template schema and evaluation report.
- Keep a deterministic fallback when the inference service is unavailable.
- Do not claim the proprietary model is trained until a checkpoint has passed the benchmark and is deployed.
