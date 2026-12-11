import type { PromptTemplate } from "./templates";

export type PromptInput = Record<string, string>;

export function forgePrompt(template: PromptTemplate, input: PromptInput) {
  const completed = template.fields
    .map((field) => ({ label: field.label, value: (input[field.key] || "").trim() }))
    .filter((field) => field.value.length > 0);

  const context = completed.map((field) => `### ${field.label}\n${field.value}`).join("\n\n");
  const steps = template.process.map((step, index) => `${index + 1}. ${step}`).join("\n");
  const deliverables = template.deliverables.map((item) => `- ${item}`).join("\n");
  const quality = template.quality.map((item) => `- [ ] ${item}`).join("\n");

  return [
    `# ${template.name.toUpperCase()} — PROMPTFORGE MASTER BRIEF`,
    `\n## 1. ROLE & EXPERTISE\n${template.role}`,
    `\n## 2. PRIMARY OUTCOME\n${template.outcome}`,
    `\n## 3. PROJECT CONTEXT\n${context || "No project context supplied. Ask focused clarification questions before proceeding."}`,
    `\n## 4. EXECUTION METHOD\n${steps}`,
    `\n## 5. REQUIRED DELIVERABLES\n${deliverables}`,
    `\n## 6. QUALITY GATE\nBefore presenting the result, verify every item below. If a requirement cannot be met, explain why rather than silently ignoring it.\n${quality}`,
    `\n## 7. RESPONSE RULES\n- Begin with a concise interpretation of the brief and identify any material assumptions.\n- Ask no more than five focused questions if missing information would materially change the result. Otherwise proceed and label assumptions.\n- Make important decisions explicit and explain trade-offs.\n- Use concrete, actionable language. Avoid generic filler and invented facts.\n- Structure the output so it can be reviewed, implemented and tested.\n- Check consistency across all sections before finalizing.`,
    `\n## 8. COMPLETION STANDARD\nDeliver a result that is specific to this brief, internally consistent, professionally usable and aligned with the stated outcome. Do not replace missing project information with arbitrary assumptions.`
  ].join("\n");
}
