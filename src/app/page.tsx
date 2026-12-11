import {
  ArrowRight, Bell, BookOpen, Check, ChevronDown, CircleHelp,
  Clock3, Compass, FileText, FolderKanban, Layers3, Plus,
  Search, Settings2, Sparkles, WandSparkles, Zap
} from "lucide-react";

const templates = [
  { icon: "✳", title: "Website Builder", description: "Plan pages, structure, design systems and features.", tag: "Popular", tone: "violet" },
  { icon: "▧", title: "Image Prompt", description: "Create precise prompts for image generation models.", tag: "Creative", tone: "blue" },
  { icon: "▶", title: "Video Prompt", description: "Build shot-by-shot prompts with camera and motion.", tag: "Creative", tone: "orange" }
];

const recent = [
  { name: "MVG Studios — Portfolio website", type: "Website Builder", edited: "Edited 2 hours ago", status: "In progress" },
  { name: "Cinematic product film", type: "Video Prompt", edited: "Edited yesterday", status: "Draft" },
  { name: "Minimal brand campaign", type: "Image Prompt", edited: "Edited 3 days ago", status: "Ready" }
];

function NavItem({ icon: Icon, label, active = false }: { icon: React.ElementType; label: string; active?: boolean }) {
  return (
    <a href="#" className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${active ? "bg-[#f0efff] font-semibold text-[#5b50d6]" : "text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900"}`}>
      <Icon size={17} strokeWidth={1.8} />{label}
    </a>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7f8fa]">
      <div className="flex min-h-screen">
        <aside className="hidden w-[250px] shrink-0 border-r border-neutral-200/80 bg-white px-5 py-6 lg:flex lg:flex-col">
          <div className="mb-10 flex items-center gap-3 px-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#6558e8] text-white shadow-sm"><WandSparkles size={19}/></div>
            <div><div className="text-[17px] font-bold tracking-tight">PromptForge</div><div className="text-[10px] font-medium uppercase tracking-[.18em] text-neutral-400">Prompt intelligence</div></div>
          </div>
          <div className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[.16em] text-neutral-400">Workspace</div>
          <nav className="space-y-1">
            <NavItem icon={Layers3} label="Overview" active />
            <NavItem icon={FolderKanban} label="My projects" />
            <NavItem icon={Compass} label="Explore templates" />
            <NavItem icon={WandSparkles} label="Prompt Lab" />
          </nav>
          <div className="mb-3 mt-9 px-3 text-[10px] font-semibold uppercase tracking-[.16em] text-neutral-400">Resources</div>
          <nav className="space-y-1">
            <NavItem icon={BookOpen} label="Knowledge base" />
            <NavItem icon={FileText} label="My prompts" />
          </nav>
          <div className="mt-auto space-y-1">
            <NavItem icon={Settings2} label="Settings" />
            <NavItem icon={CircleHelp} label="Help & feedback" />
            <div className="mt-5 flex items-center gap-3 rounded-xl border border-neutral-100 bg-neutral-50 p-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e8e5ff] text-xs font-bold text-[#5b50d6]">PF</div>
              <div className="min-w-0 flex-1"><div className="truncate text-sm font-semibold">My workspace</div><div className="text-xs text-neutral-400">Free plan</div></div>
              <ChevronDown size={15} className="text-neutral-400"/>
            </div>
          </div>
        </aside>

        <section className="min-w-0 flex-1">
          <header className="flex h-[72px] items-center justify-between border-b border-neutral-200/80 bg-white px-5 sm:px-8">
            <div className="flex items-center gap-2 text-sm text-neutral-400"><span className="font-medium text-neutral-900">Workspace</span><span>/</span><span>Overview</span></div>
            <div className="flex items-center gap-3">
              <button aria-label="Search" className="hidden rounded-lg p-2 text-neutral-500 hover:bg-neutral-100 sm:block"><Search size={18}/></button>
              <button aria-label="Notifications" className="rounded-lg p-2 text-neutral-500 hover:bg-neutral-100"><Bell size={18}/></button>
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-[#d9d4ff] to-[#a9a0f6] ring-2 ring-white"/>
            </div>
          </header>

          <div className="mx-auto max-w-[1180px] px-5 py-9 sm:px-8 sm:py-11">
            <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[.16em] text-[#6558e8]"><Sparkles size={14}/> Your creative workspace</div>
                <h1 className="text-3xl font-semibold tracking-[-.04em] text-neutral-900 sm:text-[38px]">Turn ideas into <span className="text-[#6558e8]">better prompts.</span></h1>
                <p className="mt-3 max-w-xl text-sm leading-6 text-neutral-500 sm:text-[15px]">Build clear, structured prompts for any AI tool. Start with an outcome — PromptForge helps shape the rest.</p>
              </div>
              <button className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#6558e8] px-5 text-sm font-semibold text-white shadow-[0_5px_14px_rgba(101,88,232,.2)] transition hover:bg-[#5548d5]"><Plus size={17}/> New project</button>
            </div>

            <div className="mb-9 grid gap-4 md:grid-cols-[1.55fr_1fr]">
              <div className="relative overflow-hidden rounded-2xl bg-[#201d3c] p-6 text-white shadow-soft sm:p-8">
                <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full border border-white/10"/><div className="absolute -right-1 top-8 h-40 w-40 rounded-full border border-white/10"/>
                <div className="relative max-w-lg">
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-medium text-violet-100"><Zap size={13}/> Prompt studio</div>
                  <h2 className="text-2xl font-semibold tracking-tight sm:text-[27px]">What do you want to create?</h2>
                  <p className="mt-2 text-sm leading-6 text-white/60">Describe your goal in plain language. We’ll turn it into a structured brief and a prompt ready for your AI model.</p>
                  <div className="mt-6 flex rounded-xl border border-white/15 bg-white/10 p-1.5">
                    <div className="flex min-h-11 flex-1 items-center px-3 text-sm text-white/45">I want to build a modern portfolio website…</div>
                    <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-[#292447] transition hover:bg-violet-100"><ArrowRight size={18}/></button>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2 text-[11px] text-white/55"><span className="rounded-full bg-white/10 px-2.5 py-1">Website</span><span className="rounded-full bg-white/10 px-2.5 py-1">Image</span><span className="rounded-full bg-white/10 px-2.5 py-1">Video</span><span className="rounded-full bg-white/10 px-2.5 py-1">Something else</span></div>
                </div>
              </div>
              <div className="flex flex-col justify-between rounded-2xl border border-neutral-200/80 bg-white p-6 shadow-soft">
                <div><div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#f0efff] text-[#6558e8]"><Clock3 size={19}/></div><div className="text-sm font-semibold">Your prompt workflow</div><p className="mt-1 text-xs leading-5 text-neutral-500">A simple process to turn rough ideas into useful instructions.</p></div>
                <div className="mt-6 space-y-3">
                  {["Describe your outcome", "Shape the project brief", "Generate and refine"].map((item, i) => <div key={item} className="flex items-center gap-3 text-xs text-neutral-600"><div className={`flex h-6 w-6 items-center justify-center rounded-full ${i === 0 ? "bg-[#6558e8] text-white" : "bg-neutral-100 text-neutral-400"}`}>{i === 0 ? <Check size={13}/> : i+1}</div>{item}</div>)}
                </div>
              </div>
            </div>

            <div className="mb-4 flex items-end justify-between"><div><h2 className="text-lg font-semibold tracking-tight">Start with a template</h2><p className="mt-1 text-xs text-neutral-500">Purpose-built starting points for common creative tasks.</p></div><a href="#" className="hidden items-center gap-1 text-xs font-semibold text-[#6558e8] sm:flex">Browse all <ArrowRight size={14}/></a></div>
            <div className="mb-10 grid gap-4 md:grid-cols-3">
              {templates.map((t) => <button key={t.title} className="group rounded-2xl border border-neutral-200/80 bg-white p-5 text-left shadow-soft transition hover:-translate-y-0.5 hover:border-[#c9c4ff] hover:shadow-md">
                <div className="mb-5 flex items-center justify-between"><div className={`flex h-10 w-10 items-center justify-center rounded-xl text-lg ${t.tone === "violet" ? "bg-[#f0efff] text-[#6558e8]" : t.tone === "blue" ? "bg-[#eaf4ff] text-[#397bc4]" : "bg-[#fff1e8] text-[#d97736]"}`}>{t.icon}</div><span className="rounded-full bg-neutral-50 px-2.5 py-1 text-[10px] font-medium text-neutral-400">{t.tag}</span></div>
                <div className="flex items-center justify-between"><h3 className="text-sm font-semibold">{t.title}</h3><ArrowRight size={15} className="text-neutral-300 transition group-hover:translate-x-1 group-hover:text-[#6558e8]"/></div>
                <p className="mt-2 text-xs leading-5 text-neutral-500">{t.description}</p>
              </button>)}
            </div>

            <div className="flex items-end justify-between"><div><h2 className="text-lg font-semibold tracking-tight">Recent projects</h2><p className="mt-1 text-xs text-neutral-500">Pick up where you left off.</p></div><button className="text-xs font-semibold text-[#6558e8]">View all</button></div>
            <div className="mt-4 overflow-hidden rounded-2xl border border-neutral-200/80 bg-white shadow-soft">
              {recent.map((item, i) => <div key={item.name} className={`flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center ${i !== recent.length-1 ? "border-b border-neutral-100" : ""}`}>
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-neutral-50 text-neutral-500"><FileText size={17}/></div>
                <div className="min-w-0 flex-1"><div className="truncate text-sm font-semibold text-neutral-800">{item.name}</div><div className="mt-1 text-xs text-neutral-400">{item.type} <span className="px-1">·</span> {item.edited}</div></div>
                <span className={`w-fit rounded-full px-2.5 py-1 text-[10px] font-medium ${item.status === "Ready" ? "bg-emerald-50 text-emerald-700" : "bg-neutral-100 text-neutral-500"}`}>{item.status}</span>
                <ArrowRight size={15} className="hidden text-neutral-300 sm:block"/>
              </div>)}
            </div>
            <p className="mt-8 text-center text-[11px] text-neutral-400">PromptForge V1 · Your ideas, structured.</p>
          </div>
        </section>
      </div>
    </main>
  );
}
