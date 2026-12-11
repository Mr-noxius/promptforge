"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { TemplateGallery } from "@/components/template-gallery";
import { TemplateWorkbench } from "@/components/template-workbench";
import { EngineOverview } from "@/components/engine-overview";
import { getPromptTemplate } from "@/lib/templates";
import {
  Activity, ArrowDownRight, ArrowRight, ArrowUpRight, Bell, BookOpen, Bookmark,
  Check, ChevronDown, ChevronLeft, ChevronRight, CircleHelp, Command, Copy,
  FileCode2, FileImage, FileText, Film, FolderKanban, Gauge, Globe2, Layers3,
  LayoutDashboard, Lightbulb, LockKeyhole, Menu, MessageSquareText, MoreHorizontal,
  Plus, Search, Settings2, ShieldCheck, Sparkles, WandSparkles, X, Zap
} from "lucide-react";

type PageKey = "overview" | "projects" | "templates" | "prompt-lab" | "knowledge" | "prompts" | "engine" | "settings" | "help" | "admin";
type SavedPrompt = { id: string; title: string; category: string; content: string; date: string };
type Project = { id: string; name: string; category: string; brief: string; date: string };
type Note = { id: string; title: string; body: string; date: string };

const navPrimary: { key: PageKey; label: string; icon: typeof LayoutDashboard }[] = [
  { key: "overview", label: "Overview", icon: LayoutDashboard },
  { key: "projects", label: "Projects", icon: FolderKanban },
  { key: "templates", label: "Explore templates", icon: Layers3 },
  { key: "prompt-lab", label: "Prompt Lab", icon: WandSparkles }
];
const navLibrary: { key: PageKey; label: string; icon: typeof LayoutDashboard }[] = [
  { key: "prompts", label: "My prompts", icon: Bookmark },
  { key: "knowledge", label: "Knowledge base", icon: BookOpen },
  { key: "engine", label: "PromptForge Engine", icon: Gauge }
];
const templateData = [
  { id: "website", name: "Website & landing page", category: "Development", description: "Plan polished websites with page architecture, UX, visual direction and implementation details.", icon: Globe2, color: "violet", tag: "Popular" },
  { id: "image", name: "Image generation", category: "Creative", description: "Control composition, lighting, lens, materials, style and output format.", icon: FileImage, color: "amber", tag: "Creative" },
  { id: "video", name: "Video & film direction", category: "Creative", description: "Create shot lists with camera movement, timing, transitions and motion.", icon: Film, color: "blue", tag: "Creative" },
  { id: "software", name: "Software & app build", category: "Development", description: "Translate a product idea into requirements, architecture and build tasks.", icon: FileCode2, color: "green", tag: "Technical" },
  { id: "brand", name: "Brand identity", category: "Design", description: "Define positioning, identity systems, art direction and brand applications.", icon: Sparkles, color: "pink", tag: "Design" },
  { id: "research", name: "Deep research", category: "Research", description: "Structure a research brief with questions, evidence standards and deliverables.", icon: Search, color: "cyan", tag: "Research" },
  { id: "writing", name: "Writing & storytelling", category: "Writing", description: "Shape tone, audience, narrative structure and editorial constraints.", icon: MessageSquareText, color: "orange", tag: "Writing" },
  { id: "presentation", name: "Presentation design", category: "Business", description: "Build a compelling deck with a clear storyline and slide-by-slide direction.", icon: FileText, color: "indigo", tag: "Business" }
];
const modelData = [
  { name: "OpenAI", detail: "GPT models", description: "Versatile reasoning, structured output and tool workflows.", color: "bg-emerald-50 text-emerald-700" },
  { name: "Anthropic", detail: "Claude models", description: "Long-context analysis, writing and coding workflows.", color: "bg-orange-50 text-orange-700" },
  { name: "Google", detail: "Gemini models", description: "Multimodal understanding and broad creative workflows.", color: "bg-blue-50 text-blue-700" },
  { name: "Other providers", detail: "Coming next", description: "Additional model families and custom endpoints.", color: "bg-neutral-100 text-neutral-600" }
];
const starterBrief = "I want to create a premium, modern website for a creative business. It should feel distinctive, be easy to navigate, work beautifully on mobile and guide visitors towards contacting the business.";

function readStore<T,>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try { const raw = window.localStorage.getItem(key); return raw ? JSON.parse(raw) as T : fallback; } catch { return fallback; }
}
function writeStore(key: string, value: unknown) {
  try { window.localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage may be unavailable */ }
}
function makePrompt(brief: string, category: string) {
  const focus: Record<string, string> = {
    website: "Act as a senior product designer, UX strategist and full-stack architect. Define the user problem, audience, information architecture, page-by-page content, visual system, responsive behavior, accessibility, technical architecture and acceptance criteria.",
    image: "Act as an expert art director and image-prompt engineer. Specify the subject, environment, composition, perspective, lens, lighting, color palette, material detail, visual style, atmosphere and output constraints.",
    video: "Act as a film director and cinematographer. Develop the concept into a sequence of timed shots. Specify framing, lens, camera movement, subject action, lighting, transitions, sound direction and continuity.",
    software: "Act as a principal software architect and product engineer. Define requirements, user stories, edge cases, data model, system architecture, API contracts, security, testing and an implementation plan.",
    brand: "Act as a senior brand strategist and identity designer. Define positioning, audience, differentiation, brand personality, verbal identity, visual principles and practical brand applications.",
    research: "Act as a rigorous research analyst. Define the research question, scope, methodology, source hierarchy, evidence requirements, uncertainty, counterarguments and a traceable final report.",
    writing: "Act as an experienced editor and storyteller. Clarify audience, purpose, voice, structure, key message, pacing, proof points and a strong final edit.",
    presentation: "Act as an executive presentation strategist. Build a clear narrative, define the audience takeaway, and outline each slide with headline, evidence, visual and speaker notes."
  };
  return `# ROLE\n${focus[category] || focus.website}\n\n# OBJECTIVE\n${brief.trim()}\n\n# WORKING METHOD\n1. Identify assumptions and missing information. Ask concise clarification questions only when a missing detail materially changes the result.\n2. Develop a coherent solution before producing the deliverable.\n3. Make decisions explicit and explain important trade-offs.\n4. Use concrete examples, measurable requirements and implementation-ready detail.\n\n# OUTPUT REQUIREMENTS\n- Start with a concise summary of the recommended direction.\n- Organize the response with descriptive headings and actionable steps.\n- Distinguish confirmed facts, assumptions and recommendations.\n- Include relevant constraints, edge cases and quality checks.\n- Avoid generic filler, unsupported claims and unnecessary repetition.\n\n# QUALITY BAR\nThe result must be specific, internally consistent, practical to execute and aligned with the stated objective. Before finalizing, check completeness, clarity and compliance with every constraint.`;
}

export function PromptForgeApp({ page, templateSlug }: { page: PageKey; templateSlug?: string }) {
  const [mobileNav, setMobileNav] = useState(false);
  const [brief, setBrief] = useState("");
  const [category, setCategory] = useState("website");
  const [generated, setGenerated] = useState("");
  const [projects, setProjects] = useState<Project[]>([]);
  const [prompts, setPrompts] = useState<SavedPrompt[]>([]);
  const [notes, setNotes] = useState<Note[]>([]);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [noteTitle, setNoteTitle] = useState("");
  const [noteBody, setNoteBody] = useState("");
  const [toast, setToast] = useState("");
  const [showNewProject, setShowNewProject] = useState(false);
  const [projectName, setProjectName] = useState("");

  useEffect(() => {
    setProjects(readStore<Project[]>("pf-projects", []));
    setPrompts(readStore<SavedPrompt[]>("pf-prompts", []));
    setNotes(readStore<Note[]>("pf-notes", []));
  }, []);
  const notify = (message: string) => { setToast(message); window.setTimeout(() => setToast(""), 2400); };
  const pageTitles: Record<PageKey, { title: string; eyebrow: string; description: string }> = {
    overview: { title: "Your creative command centre.", eyebrow: "WORKSPACE / OVERVIEW", description: "Turn complex ideas into clear instructions your AI tools can actually use." },
    projects: { title: "Everything starts with a project.", eyebrow: "WORKSPACE / PROJECTS", description: "Keep briefs, prompts and iterations together in one focused workspace." },
    templates: { title: "A better starting point.", eyebrow: "LIBRARY / TEMPLATES", description: "Purpose-built frameworks for the work you want to get done." },
    "prompt-lab": { title: "Build prompts with intent.", eyebrow: "WORKSPACE / PROMPT LAB", description: "Describe the outcome. Forge a structured prompt. Refine it until it is ready." },
    knowledge: { title: "Your knowledge, in context.", eyebrow: "LIBRARY / KNOWLEDGE BASE", description: "Collect the context, references and constraints that make every prompt sharper." },
    prompts: { title: "Your best work, saved.", eyebrow: "LIBRARY / MY PROMPTS", description: "A searchable library of prompts you have created and want to reuse." },
    engine: { title: "One engine. Built for prompts.", eyebrow: "INTELLIGENCE / PROMPTFORGE ENGINE", description: "A specialist prompt system—not a menu of general-purpose chatbots." },
    settings: { title: "Make PromptForge yours.", eyebrow: "WORKSPACE / SETTINGS", description: "Manage your workspace preferences and generation defaults." },
    help: { title: "A clearer way to create.", eyebrow: "SUPPORT / HELP CENTRE", description: "Learn the workflow and get more value from every prompt." },
    admin: { title: "Platform overview.", eyebrow: "ADMINISTRATION", description: "A central view of your workspace and platform readiness." }
  };
  const meta = pageTitles[page];
  const navLink = (key: PageKey) => key === "overview" ? "/" : `/${key}`;
  const saveProjects = (next: Project[]) => { setProjects(next); writeStore("pf-projects", next); };
  const savePrompts = (next: SavedPrompt[]) => { setPrompts(next); writeStore("pf-prompts", next); };
  const saveNotes = (next: Note[]) => { setNotes(next); writeStore("pf-notes", next); };
  const generate = () => {
    if (brief.trim().length < 12) { notify("Add a little more detail to your brief first."); return; }
    setGenerated(makePrompt(brief, category));
    notify("Your structured prompt is ready.");
  };
  const savePrompt = () => {
    if (!generated) return;
    const item = { id: crypto.randomUUID(), title: brief.trim().slice(0, 54), category, content: generated, date: new Date().toISOString() };
    savePrompts([item, ...prompts]); notify("Prompt saved to My prompts.");
  };
  const copyText = async (value: string) => {
    try { await navigator.clipboard.writeText(value); notify("Copied to clipboard."); } catch { notify("Clipboard access is unavailable in this browser."); }
  };
  const createProject = () => {
    const name = projectName.trim() || "Untitled project";
    const next = [{ id: crypto.randomUUID(), name, category: "General", brief: "", date: new Date().toISOString() }, ...projects];
    saveProjects(next); setProjectName(""); setShowNewProject(false); notify("Project created.");
  };
  const addNote = () => {
    if (!noteTitle.trim() || !noteBody.trim()) { notify("Add a title and some content."); return; }
    saveNotes([{ id: crypto.randomUUID(), title: noteTitle.trim(), body: noteBody.trim(), date: new Date().toISOString() }, ...notes]);
    setNoteTitle(""); setNoteBody(""); notify("Knowledge item saved.");
  };
  const filteredTemplates = useMemo(() => templateData.filter(t => (filter === "All" || t.category === filter) && (t.name + t.description).toLowerCase().includes(query.toLowerCase())), [filter, query]);
  const filteredPrompts = prompts.filter(p => (p.title + p.content + p.category).toLowerCase().includes(query.toLowerCase()));
  const filteredProjects = projects.filter(p => (p.name + p.brief).toLowerCase().includes(query.toLowerCase()));

  const Button = ({ children, onClick, secondary = false }: { children: React.ReactNode; onClick: () => void; secondary?: boolean }) => (
    <button onClick={onClick} className={secondary ? "inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:border-violet-200 hover:bg-violet-50" : "inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(109,82,220,.2)] transition hover:-translate-y-0.5 hover:bg-violet-700"}>{children}</button>
  );
  const Card = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => <section className={`rounded-2xl border border-slate-200/80 bg-white shadow-[0_2px_12px_rgba(20,25,50,.025)] ${className}`}>{children}</section>;
  const FieldLabel = ({ children }: { children: React.ReactNode }) => <label className="mb-2 block text-xs font-semibold uppercase tracking-[.12em] text-slate-500">{children}</label>;
  const promptStudio = (compact = false) => <Card className="overflow-hidden">
    <div className="border-b border-slate-100 bg-gradient-to-r from-[#211d3d] via-[#302653] to-[#40316b] p-6 text-white sm:p-8">
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-semibold tracking-wide text-violet-100"><Sparkles size={13}/> PROMPT STUDIO</div>
      <h2 className="text-2xl font-semibold tracking-[-.04em] sm:text-[30px]">What are you trying to create?</h2>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-white/65">Start with the outcome. PromptForge structures the role, objective, context, constraints and quality bar.</p>
    </div>
    <div className="space-y-5 p-5 sm:p-7">
      <div><FieldLabel>Your brief</FieldLabel><textarea value={brief} onChange={e => setBrief(e.target.value)} placeholder="Example: I want to create a cinematic 30-second launch film for a premium electric motorcycle brand..." rows={compact ? 3 : 5} className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm leading-6 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100"/></div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div><FieldLabel>Specialist workflow</FieldLabel><select value={category} onChange={e => window.location.assign(`/templates/${e.target.value}`)} className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-violet-400 focus:ring-4 focus:ring-violet-100">{templateData.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}</select></div>
        
      </div>
      <div className="flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between"><p className="text-xs text-slate-400">Your brief stays in this browser until you save it.</p><Button onClick={generate}><WandSparkles size={16}/> Forge my prompt <ArrowRight size={15}/></Button></div>
      {generated && <div className="rounded-2xl border border-violet-200 bg-violet-50/40 p-4 sm:p-5"><div className="mb-3 flex flex-wrap items-center justify-between gap-2"><div><div className="text-sm font-bold text-slate-900">Your structured prompt</div><div className="mt-1 text-xs text-slate-500">Review, copy or save this version.</div></div><div className="flex gap-2"><Button secondary onClick={() => copyText(generated)}><Copy size={14}/> Copy</Button><Button onClick={savePrompt}><Bookmark size={14}/> Save prompt</Button></div></div><pre className="max-h-[460px] overflow-auto whitespace-pre-wrap rounded-xl border border-violet-100 bg-white p-4 font-mono text-xs leading-6 text-slate-700">{generated}</pre></div>}
    </div>
  </Card>;

  const renderPage = () => {
    if (page === "overview") return <>
      <div className="mb-8 grid gap-5 xl:grid-cols-[1.65fr_.85fr]">
        <div className="relative overflow-hidden rounded-[26px] bg-[#211d3d] p-7 text-white shadow-[0_18px_50px_rgba(35,27,73,.14)] sm:p-9">
          <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full border border-white/10"/><div className="pointer-events-none absolute right-8 top-12 h-48 w-48 rounded-full border border-white/10"/><div className="pointer-events-none absolute bottom-[-90px] right-28 h-52 w-52 rounded-full bg-violet-500/15 blur-3xl"/>
          <div className="relative max-w-xl"><div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-violet-100"><Zap size={13}/> YOUR SPECIALIST PROMPT WORKFLOW</div><h2 className="text-3xl font-semibold leading-[1.12] tracking-[-.045em] sm:text-[42px]">From a rough idea<br/>to a <span className="text-violet-300">brilliant prompt.</span></h2><p className="mt-4 max-w-md text-sm leading-6 text-white/60">Less guesswork. More direction. Build precise, structured prompts with a workflow designed around the task.</p><div className="mt-7 flex flex-wrap gap-3"><a href="/prompt-lab" className="inline-flex h-11 items-center gap-2 rounded-xl bg-white px-5 text-sm font-bold text-[#292344] transition hover:-translate-y-0.5 hover:bg-violet-100"><WandSparkles size={16}/> Open Prompt Lab <ArrowRight size={15}/></a><a href="/templates" className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/20 px-4 text-sm font-semibold text-white transition hover:bg-white/10">Explore templates</a></div></div>
        </div>
        <Card className="flex flex-col justify-between p-6 sm:p-7"><div><div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700"><ShieldCheck size={21}/></div><div className="text-lg font-bold tracking-tight text-slate-900">A better prompt has a system.</div><p className="mt-2 text-sm leading-6 text-slate-500">PromptForge helps you define the role, outcome, context, constraints and quality criteria before you hit generate.</p></div><div className="mt-7 space-y-3">{["Intent & objective","Context & constraints","Output & quality bar"].map((x,i)=><div key={x} className="flex items-center gap-3 text-sm text-slate-600"><span className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100 text-xs font-bold text-slate-500">0{i+1}</span>{x}<Check size={15} className="ml-auto text-emerald-600"/></div>)}</div></Card>
      </div>
      <div className="mb-8 grid grid-cols-2 gap-3 xl:grid-cols-4">{[{label:"Projects",value:projects.length,icon:FolderKanban,sub:"In your workspace"},{label:"Saved prompts",value:prompts.length,icon:Bookmark,sub:"Ready to reuse"},{label:"Knowledge items",value:notes.length,icon:BookOpen,sub:"Your references"},{label:"Prompt templates",value:templateData.length,icon:Layers3,sub:"Available starters"}].map((s)=><Card key={s.label} className="p-4 sm:p-5"><div className="flex items-center justify-between"><span className="text-xs font-medium text-slate-500">{s.label}</span><s.icon size={17} className="text-violet-500"/></div><div className="mt-3 text-3xl font-semibold tracking-[-.05em] text-slate-900">{s.value}</div><div className="mt-1 text-[11px] text-slate-400">{s.sub}</div></Card>)}</div>
      <div className="mb-4 flex items-end justify-between"><div><div className="text-lg font-bold tracking-tight text-slate-900">Start creating</div><p className="mt-1 text-xs text-slate-500">Choose a workflow and make something useful.</p></div><a href="/templates" className="text-xs font-semibold text-violet-700">View all templates <ArrowRight size={13} className="ml-1 inline"/></a></div>
      <div className="mb-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">{templateData.slice(0,4).map(t=><a key={t.id} href={`/templates/${t.id}`} className="group rounded-2xl border border-slate-200/80 bg-white p-5 transition hover:-translate-y-1 hover:border-violet-200 hover:shadow-[0_12px_30px_rgba(40,30,80,.07)]"><div className="mb-5 flex items-center justify-between"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-700"><t.icon size={19}/></span><ArrowUpRight size={16} className="text-slate-300 transition group-hover:text-violet-600"/></div><div className="text-sm font-bold text-slate-900">{t.name}</div><p className="mt-2 text-xs leading-5 text-slate-500">{t.description}</p></a>)}</div>
      <div className="grid gap-5 xl:grid-cols-[1.3fr_.7fr]"><Card className="p-5 sm:p-6"><div className="mb-4 flex items-center justify-between"><div><div className="font-bold text-slate-900">Recent projects</div><div className="mt-1 text-xs text-slate-400">Pick up where you left off.</div></div><a href="/projects" className="text-xs font-semibold text-violet-700">View projects</a></div>{projects.length ? projects.slice(0,4).map(p=><div key={p.id} className="flex items-center gap-3 border-t border-slate-100 py-3"><div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-50 text-violet-700"><FolderKanban size={16}/></div><div className="min-w-0 flex-1"><div className="truncate text-sm font-semibold text-slate-800">{p.name}</div><div className="text-xs text-slate-400">{new Date(p.date).toLocaleDateString()}</div></div><ChevronRight size={16} className="text-slate-300"/></div>):<div className="rounded-xl bg-slate-50 p-5 text-center text-sm text-slate-500">Your first project is one click away.</div>}</Card><Card className="p-5 sm:p-6"><div className="font-bold text-slate-900">Quick actions</div><div className="mt-4 space-y-2">{[{label:"Create a new project",href:"/projects",icon:Plus},{label:"Build a prompt",href:"/prompt-lab",icon:WandSparkles},{label:"Browse model options",href:"/models",icon:Gauge},{label:"Add knowledge",href:"/knowledge",icon:BookOpen}].map(a=><a key={a.label} href={a.href} className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600 transition hover:bg-violet-50 hover:text-violet-700"><a.icon size={16}/>{a.label}<ArrowRight size={14} className="ml-auto opacity-50"/></a>)}</div></Card></div>
    </>;
    if (page === "prompt-lab") return promptStudio();
    if (page === "projects") return <><div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><div className="relative w-full sm:max-w-sm"><Search size={16} className="absolute left-3 top-3 text-slate-400"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search projects..." className="h-10 w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 text-sm outline-none focus:border-violet-400"/></div><Button onClick={()=>setShowNewProject(true)}><Plus size={16}/> New project</Button></div><div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{filteredProjects.map(p=><Card key={p.id} className="p-5"><div className="mb-5 flex items-center justify-between"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-700"><FolderKanban size={18}/></span><button onClick={()=>saveProjects(projects.filter(x=>x.id!==p.id))} className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600" aria-label="Delete project"><X size={15}/></button></div><div className="font-bold text-slate-900">{p.name}</div><div className="mt-1 text-xs text-slate-400">{p.category} · {new Date(p.date).toLocaleDateString()}</div><p className="mt-3 line-clamp-2 text-sm text-slate-500">{p.brief || "No brief added yet."}</p><a href="/prompt-lab" className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-violet-700">Create a prompt <ArrowRight size={13}/></a></Card>)}{!filteredProjects.length&&<Card className="col-span-full flex flex-col items-center p-12 text-center"><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-50 text-violet-700"><FolderKanban/></div><h3 className="mt-4 font-bold text-slate-900">No projects yet</h3><p className="mt-2 max-w-sm text-sm text-slate-500">Create a project to keep your briefs and prompt work organized.</p><button onClick={()=>setShowNewProject(true)} className="mt-5 text-sm font-bold text-violet-700">Create your first project</button></Card>}</div></>;
    if (page === "templates") return templateSlug ? (getPromptTemplate(templateSlug) ? <TemplateWorkbench template={getPromptTemplate(templateSlug)!}/> : null) : <TemplateGallery/>;
    if (page === "engine") return <EngineOverview/>;
    if (page === "prompts") return <><div className="mb-5 flex items-center gap-3"><div className="relative max-w-md flex-1"><Search size={16} className="absolute left-3 top-3 text-slate-400"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search saved prompts..." className="h-10 w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 text-sm outline-none focus:border-violet-400"/></div><span className="text-xs text-slate-400">{prompts.length} saved</span></div><div className="space-y-3">{filteredPrompts.map(p=><Card key={p.id} className="p-5"><div className="flex flex-col gap-3 sm:flex-row sm:items-start"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-700"><Bookmark size={17}/></div><div className="min-w-0 flex-1"><div className="font-bold text-slate-900">{p.title}</div><div className="mt-1 text-xs text-slate-400">{p.category} · {new Date(p.date).toLocaleDateString()}</div><details className="mt-3"><summary className="cursor-pointer text-xs font-semibold text-violet-700">View prompt</summary><pre className="mt-3 max-h-72 overflow-auto whitespace-pre-wrap rounded-xl bg-slate-50 p-4 font-mono text-xs leading-5 text-slate-600">{p.content}</pre></details></div><div className="flex gap-2"><Button secondary onClick={()=>copyText(p.content)}><Copy size={14}/> Copy</Button><button onClick={()=>savePrompts(prompts.filter(x=>x.id!==p.id))} className="rounded-xl border border-slate-200 px-3 text-slate-400 hover:bg-red-50 hover:text-red-600" aria-label="Delete prompt"><X size={15}/></button></div></div></Card>)}{!filteredPrompts.length&&<Card className="p-12 text-center"><Bookmark size={25} className="mx-auto text-violet-500"/><div className="mt-3 font-bold text-slate-900">No saved prompts found</div><p className="mt-1 text-sm text-slate-500">Create something in Prompt Lab and save it here.</p><a href="/prompt-lab" className="mt-4 inline-block text-sm font-bold text-violet-700">Open Prompt Lab</a></Card>}</div></>;
    if (page === "knowledge") return <div className="grid gap-5 xl:grid-cols-[.8fr_1.2fr]"><Card className="h-fit p-5 sm:p-6"><div className="font-bold text-slate-900">Add knowledge</div><p className="mt-1 text-xs leading-5 text-slate-500">Save useful context, brand guidelines, requirements or reference notes for later.</p><div className="mt-5"><FieldLabel>Title</FieldLabel><input value={noteTitle} onChange={e=>setNoteTitle(e.target.value)} placeholder="e.g. Brand voice guidelines" className="h-11 w-full rounded-xl border border-slate-200 px-3 text-sm outline-none focus:border-violet-400"/></div><div className="mt-4"><FieldLabel>Content</FieldLabel><textarea value={noteBody} onChange={e=>setNoteBody(e.target.value)} rows={6} placeholder="Add the details you want to keep..." className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm leading-6 outline-none focus:border-violet-400"/></div><button onClick={addNote} className="mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-violet-600 text-sm font-bold text-white hover:bg-violet-700"><Plus size={15}/> Save knowledge item</button></Card><div className="space-y-3">{notes.map(n=><Card key={n.id} className="p-5"><div className="flex items-start gap-3"><div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-700"><Lightbulb size={17}/></div><div className="min-w-0 flex-1"><div className="font-bold text-slate-900">{n.title}</div><div className="mt-1 text-xs text-slate-400">Added {new Date(n.date).toLocaleDateString()}</div><p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-slate-600">{n.body}</p></div><button onClick={()=>saveNotes(notes.filter(x=>x.id!==n.id))} className="text-slate-300 hover:text-red-600" aria-label="Delete knowledge item"><X size={16}/></button></div></Card>)}{!notes.length&&<Card className="flex min-h-64 flex-col items-center justify-center p-8 text-center"><BookOpen size={25} className="text-violet-500"/><div className="mt-3 font-bold text-slate-900">Your knowledge base is ready</div><p className="mt-2 max-w-xs text-sm text-slate-500">Add your first reference. Saved items are stored in this browser for now.</p></Card>}</div></div>;
    if (page === "settings") return <div className="grid gap-5 xl:grid-cols-2"><Card className="p-6"><div className="text-base font-bold text-slate-900">PromptForge defaults</div><p className="mt-1 text-xs text-slate-500">Choose the specialist workflow that opens first.</p><div className="mt-6"><FieldLabel>Default workflow</FieldLabel><select value={category} onChange={e=>setCategory(e.target.value)} className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm">{templateData.map(t=><option key={t.id} value={t.id}>{t.name}</option>)}</select></div><div className="mt-5 rounded-xl bg-violet-50 p-4 text-xs leading-5 text-violet-800">These preferences are currently stored in this browser. Account sync will be added with the secure workspace backend.</div></Card><Card className="p-6"><div className="text-base font-bold text-slate-900">Workspace data</div><p className="mt-1 text-xs text-slate-500">Your current browser-local data.</p><div className="mt-5 space-y-3">{[{label:"Projects",value:projects.length},{label:"Saved prompts",value:prompts.length},{label:"Knowledge items",value:notes.length}].map(x=><div key={x.label} className="flex justify-between border-b border-slate-100 pb-3 text-sm"><span className="text-slate-500">{x.label}</span><b className="text-slate-900">{x.value}</b></div>)}</div><button onClick={()=>{if(window.confirm("Delete all PromptForge data stored in this browser?")){saveProjects([]);savePrompts([]);saveNotes([]);notify("Browser data cleared.");}}} className="mt-6 text-xs font-bold text-red-600 hover:text-red-700">Clear local workspace data</button></Card></div>;
    if (page === "help") return <div className="grid gap-4 md:grid-cols-2">{[{q:"What is PromptForge?",a:"PromptForge turns an outcome or rough idea into a structured instruction set with role, objective, context, constraints and quality criteria."},{q:"How do I create my first prompt?",a:"Open Prompt Lab, describe what you want to achieve, choose a task category, then select Forge my prompt."},{q:"Can I use the prompt with any AI model?",a:"PromptForge uses one specialist prompt engine. You do not need to choose between general-purpose AI providers."},{q:"Where is my work saved?",a:"In this initial workspace, projects, prompts and knowledge notes are stored in your current browser. Cross-device account sync requires authentication and a database."},{q:"How do templates work?",a:"Templates provide a domain-specific starting framework. Choose one in Explore templates and continue refining the brief in Prompt Lab."},{q:"Is my content sent to an AI provider?",a:"The current prompt builder runs locally in your browser and does not send your brief to an AI provider."}].map(x=><Card key={x.q} className="p-5"><div className="flex items-center gap-2 font-bold text-slate-900"><CircleHelp size={17} className="text-violet-600"/>{x.q}</div><p className="mt-3 text-sm leading-6 text-slate-500">{x.a}</p></Card>)}</div>;
    return <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{[{label:"Workspace storage",value:"Browser local",detail:"Authentication and cloud database pending",icon:FolderKanban},{label:"Prompt templates",value:String(templateData.length),detail:"Initial template library available",icon:Layers3},{label:"AI providers",value:"Specialist engine",detail:"One prompt-focused engine; proprietary model training is a future phase",icon:Zap},{label:"Deployment",value:"Production",detail:"Hosted on Vercel · Frankfurt region",icon:Globe2},{label:"Security",value:"Baseline",detail:"Specialist prompt compiler; no external provider selection",icon:ShieldCheck},{label:"Performance",value:"Optimized build",detail:"Next.js production build with static page rendering",icon:Activity}].map(x=><Card key={x.label} className="p-5"><x.icon size={19} className="text-violet-600"/><div className="mt-4 text-xs font-semibold uppercase tracking-wider text-slate-400">{x.label}</div><div className="mt-1 text-lg font-bold text-slate-900">{x.value}</div><p className="mt-2 text-xs leading-5 text-slate-500">{x.detail}</p></Card>)}</div>;
  };

  return <div className="min-h-screen bg-[#f7f8fc] text-slate-900">
    {mobileNav && <button aria-label="Close menu" onClick={()=>setMobileNav(false)} className="fixed inset-0 z-40 bg-slate-950/30 lg:hidden"/>}
    <aside className={`fixed inset-y-0 left-0 z-50 flex w-[258px] flex-col border-r border-slate-200/80 bg-white px-4 py-5 transition-transform duration-200 lg:translate-x-0 ${mobileNav?"translate-x-0":"-translate-x-full"}`}>
      <Link href="/" className="mb-9 flex items-center gap-3 px-2"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-700 text-white shadow-lg shadow-violet-200"><WandSparkles size={20}/></span><span><span className="block text-[17px] font-extrabold tracking-[-.04em] text-slate-900">PromptForge</span><span className="block text-[9px] font-bold uppercase tracking-[.2em] text-slate-400">Prompt intelligence</span></span></Link>
      <div className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[.16em] text-slate-400">Workspace</div><nav className="space-y-1">{navPrimary.map(n=><a key={n.key} href={navLink(n.key)} onClick={()=>setMobileNav(false)} className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-semibold transition ${page===n.key?"bg-violet-50 text-violet-700 shadow-sm":"text-slate-500 hover:bg-slate-50 hover:text-slate-900"}`}><n.icon size={17} strokeWidth={1.8}/>{n.label}{n.key==="prompt-lab"&&<span className="ml-auto rounded-full bg-violet-100 px-2 py-0.5 text-[9px] font-bold text-violet-700">NEW</span>}</a>)}</nav>
      <div className="mb-2 mt-8 px-3 text-[10px] font-bold uppercase tracking-[.16em] text-slate-400">Your library</div><nav className="space-y-1">{navLibrary.map(n=><a key={n.key} href={navLink(n.key)} onClick={()=>setMobileNav(false)} className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-semibold transition ${page===n.key?"bg-violet-50 text-violet-700":"text-slate-500 hover:bg-slate-50 hover:text-slate-900"}`}><n.icon size={17} strokeWidth={1.8}/>{n.label}</a>)}</nav>
      <div className="mb-2 mt-8 px-3 text-[10px] font-bold uppercase tracking-[.16em] text-slate-400">Support</div><nav className="space-y-1"><a href="/help" className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-semibold ${page==="help"?"bg-violet-50 text-violet-700":"text-slate-500 hover:bg-slate-50"}`}><CircleHelp size={17}/>Help centre</a><a href="/settings" className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-semibold ${page==="settings"?"bg-violet-50 text-violet-700":"text-slate-500 hover:bg-slate-50"}`}><Settings2 size={17}/>Settings</a><a href="/admin" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-semibold text-slate-500 hover:bg-slate-50"><ShieldCheck size={17}/>Admin overview</a></nav>
      <div className="mt-auto rounded-2xl bg-gradient-to-br from-[#252044] to-[#41336d] p-4 text-white"><div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-white/10"><Sparkles size={16}/></div><div className="text-sm font-bold">Make every prompt count.</div><p className="mt-1 text-[11px] leading-5 text-white/55">A thoughtful brief is the first step to a better result.</p><a href="/prompt-lab" className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-violet-200">Start creating <ArrowRight size={13}/></a></div>
      <div className="mt-4 flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3"><div className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-100 text-xs font-extrabold text-violet-700">PF</div><div className="min-w-0 flex-1"><div className="truncate text-xs font-bold text-slate-800">My workspace</div><div className="text-[10px] text-slate-400">Personal workspace</div></div><MoreHorizontal size={17} className="text-slate-400"/></div>
    </aside>
    <div className="min-h-screen lg:pl-[258px]">
      <header className="sticky top-0 z-30 flex h-[68px] items-center justify-between border-b border-slate-200/80 bg-white/90 px-4 backdrop-blur-xl sm:px-7">
        <div className="flex items-center gap-3"><button onClick={()=>setMobileNav(true)} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden" aria-label="Open menu"><Menu size={19}/></button><div className="hidden items-center gap-2 text-xs text-slate-400 sm:flex"><span>PromptForge</span><ChevronRight size={13}/><span className="font-semibold text-slate-700">{meta.title.replace(/[.]/g,"")}</span></div><div className="text-sm font-bold text-slate-800 sm:hidden">{meta.eyebrow.split(" / ").pop()}</div></div>
        <div className="flex items-center gap-2 sm:gap-3"><div className="relative hidden md:block"><Search size={15} className="absolute left-3 top-2.5 text-slate-400"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search workspace..." className="h-9 w-52 rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-12 text-xs outline-none transition focus:w-64 focus:border-violet-300 focus:bg-white"/><span className="absolute right-2 top-2 rounded border border-slate-200 bg-white px-1 text-[9px] text-slate-400">⌘ K</span></div><button className="relative rounded-lg p-2 text-slate-500 transition hover:bg-slate-100" aria-label="Notifications"><Bell size={17}/><span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-violet-500 ring-2 ring-white"/></button><div className="h-8 w-8 rounded-full bg-gradient-to-br from-violet-200 to-indigo-300 ring-2 ring-white"/></div>
      </header>
      <main className="mx-auto max-w-[1440px] px-4 pb-12 pt-7 sm:px-7 sm:pt-9 xl:px-10">
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><div className="mb-2 text-[10px] font-extrabold tracking-[.18em] text-violet-600">{meta.eyebrow}</div><h1 className="max-w-3xl text-[27px] font-semibold leading-tight tracking-[-.045em] text-slate-950 sm:text-[34px]">{meta.title}</h1><p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">{meta.description}</p></div>{page!=="prompt-lab"&&<Button onClick={()=>page==="projects"?setShowNewProject(true):window.location.assign("/prompt-lab")}><Plus size={15}/>{page==="projects"?"New project":"New prompt"}</Button>}</div>
        {renderPage()}
        <footer className="mt-12 flex flex-col justify-between gap-2 border-t border-slate-200/70 pt-5 text-[10px] text-slate-400 sm:flex-row"><span>PromptForge · Prompt intelligence for better AI work</span><span>V1 workspace · Your ideas, structured.</span></footer>
      </main>
    </div>
    {showNewProject&&<div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/40 p-4"><div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"><div className="flex items-center justify-between"><h3 className="text-lg font-bold text-slate-900">Create a project</h3><button onClick={()=>setShowNewProject(false)} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"><X size={17}/></button></div><p className="mt-1 text-sm text-slate-500">Give your next idea a home.</p><input autoFocus value={projectName} onChange={e=>setProjectName(e.target.value)} onKeyDown={e=>e.key==="Enter"&&createProject()} placeholder="e.g. Brand launch campaign" className="mt-5 h-11 w-full rounded-xl border border-slate-200 px-3 text-sm outline-none focus:border-violet-400"/><div className="mt-5 flex justify-end gap-2"><Button secondary onClick={()=>setShowNewProject(false)}>Cancel</Button><Button onClick={createProject}>Create project <ArrowRight size={14}/></Button></div></div></div>}
    {toast&&<div role="status" className="fixed bottom-5 right-5 z-[70] flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-2xl"><Check size={16} className="text-emerald-400"/>{toast}</div>}
  </div>;
}
