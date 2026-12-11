"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, ChevronRight, Copy, Download, FileText, Sparkles, WandSparkles } from "lucide-react";
import { forgePrompt } from "@/lib/promptforge-engine";
import type { PromptInput } from "@/lib/promptforge-engine";
import type { PromptTemplate } from "@/lib/templates";

type SavedPrompt = { id: string; title: string; category: string; content: string; date: string };

export function TemplateWorkbench({ template }: { template: PromptTemplate }) {
  const [values, setValues] = useState<PromptInput>({});
  const [result, setResult] = useState("");
  const [activeStep, setActiveStep] = useState(0);
  const [toast, setToast] = useState("");
  const required = template.fields.filter((field) => field.required);
  const optional = template.fields.filter((field) => !field.required);
  const completion = useMemo(() => template.fields.filter((field) => (values[field.key] || "").trim().length > 0).length, [template.fields, values]);
  const missing = required.filter((field) => !(values[field.key] || "").trim());
  const update = (key: string, value: string) => {
    setValues((current) => ({ ...current, [key]: value }));
    setResult("");
    setActiveStep((current) => current === 2 ? 1 : current);
  };
  const notify = (message: string) => { setToast(message); window.setTimeout(() => setToast(""), 2200); };
  const generate = () => {
    if (missing.length) {
      setActiveStep(0);
      notify("Complete the required fields to continue.");
      return;
    }
    setResult(forgePrompt(template, values));
    setActiveStep(2);
    notify("Your tailored prompt has been created.");
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(result); notify("Prompt copied."); }
    catch { notify("Clipboard access is unavailable."); }
  };
  const save = () => {
    try {
      const current = JSON.parse(localStorage.getItem("pf-prompts") || "[]") as SavedPrompt[];
      const title = (values[template.fields[0].key] || template.name).slice(0, 60);
      const item: SavedPrompt = { id: crypto.randomUUID(), title, category: template.slug, content: result, date: new Date().toISOString() };
      localStorage.setItem("pf-prompts", JSON.stringify([item, ...current]));
      notify("Saved to My prompts.");
    } catch { notify("Could not save this prompt in browser storage."); }
  };
  const download = () => {
    const blob = new Blob([result], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `promptforge-${template.slug}-prompt.md`;
    anchor.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const fields = activeStep === 0 ? required : optional;
  return <div className="space-y-6">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <Link href="/templates" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-violet-700"><ArrowLeft size={15}/> All templates</Link>
      <span className="rounded-full border border-violet-100 bg-violet-50 px-3 py-1.5 text-[11px] font-bold text-violet-700">PROMPTFORGE SPECIALIST TEMPLATE</span>
    </div>
    <div className="grid gap-5 xl:grid-cols-[minmax(0,1.1fr)_minmax(300px,.7fr)]">
      <section className="overflow-hidden rounded-[26px] border border-slate-200 bg-white shadow-sm">
        <div className="bg-gradient-to-br from-[#211d3d] via-[#302653] to-[#51408b] p-7 text-white sm:p-9">
          <div className="text-[10px] font-bold uppercase tracking-[.2em] text-violet-200">{template.category} · Guided workflow</div>
          <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-[-.05em] sm:text-[38px]">{template.name}</h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-white/65">{template.description}</p>
          <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-violet-100"><Sparkles size={14}/>{template.outcome}</div>
        </div>
        <div className="border-b border-slate-100 px-5 py-4 sm:px-7">
          <div className="flex items-center justify-between gap-4">
            <div className="flex gap-2">
              {[{n:"01",label:"Required brief"},{n:"02",label:"Extra context"},{n:"03",label:"Your prompt"}].map((step,index)=>{const blocked=(index===1&&missing.length>0)||(index===2&&!result);return <button key={step.n} type="button" disabled={blocked} aria-current={activeStep===index?"step":undefined} onClick={()=>setActiveStep(index)} className={`flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold transition disabled:cursor-not-allowed disabled:opacity-40 ${activeStep===index?"bg-violet-600 text-white":"bg-slate-50 text-slate-500 hover:bg-violet-50"}`}><span>{step.n}</span><span className="hidden sm:inline">{step.label}</span></button>})}
            </div>
            <span className="shrink-0 text-[11px] font-semibold text-slate-400">{completion}/{template.fields.length} filled</span>
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-violet-500 transition-all" style={{width:`${completion/template.fields.length*100}%`}}/></div>
        </div>
        <div className="space-y-5 p-5 sm:p-7">
          {activeStep < 2 ? <>
            <div><h3 className="text-lg font-bold tracking-tight text-slate-900">{activeStep===0?"Start with the essentials":"Add the details that make it yours"}</h3><p className="mt-1 text-sm text-slate-500">{activeStep===0?"These required details define the direction of your prompt.":"Optional context gives the engine more precision and fewer assumptions."}</p></div>
            {fields.map((field)=><div key={field.key}>
              <label htmlFor={field.key} className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-800">{field.label}{field.required&&<span className="text-[10px] font-bold uppercase tracking-wide text-violet-600">Required</span>}</label>
              {field.type==="textarea" || !field.type ? <textarea id={field.key} rows={3} value={values[field.key]||""} onChange={event=>update(field.key,event.target.value)} placeholder={field.placeholder} className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm leading-6 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100"/> : <input id={field.key} value={values[field.key]||""} onChange={event=>update(field.key,event.target.value)} placeholder={field.placeholder} className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100"/>}
              <p className="mt-1.5 text-xs leading-5 text-slate-400">{field.hint}</p>
            </div>)}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
              <button onClick={()=>setActiveStep(activeStep===0?1:0)} className="text-sm font-semibold text-slate-500 hover:text-slate-900">{activeStep===0?"Skip to extra context":"Back to required fields"}</button>
              {activeStep===0?<button onClick={()=>setActiveStep(1)} className="inline-flex h-11 items-center gap-2 rounded-xl bg-violet-600 px-5 text-sm font-bold text-white shadow-lg shadow-violet-200 transition hover:bg-violet-700">Continue <ArrowRight size={15}/></button>:<button onClick={generate} className="inline-flex h-11 items-center gap-2 rounded-xl bg-violet-600 px-5 text-sm font-bold text-white shadow-lg shadow-violet-200 transition hover:bg-violet-700"><WandSparkles size={16}/> Forge prompt</button>}
            </div>
          </> : <div>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><div><h3 className="text-lg font-bold text-slate-900">Your {template.name.toLowerCase()} prompt</h3><p className="mt-1 text-sm text-slate-500">Generated with the PromptForge specialist engine.</p></div><button onClick={()=>setActiveStep(1)} className="text-xs font-bold text-violet-700">Edit brief</button></div>
            <pre className="max-h-[720px] overflow-auto whitespace-pre-wrap rounded-2xl border border-slate-200 bg-[#fbfbfe] p-5 font-mono text-xs leading-6 text-slate-700">{result}</pre>
            <div className="mt-4 flex flex-wrap gap-2"><button onClick={copy} className="inline-flex h-10 items-center gap-2 rounded-xl bg-violet-600 px-4 text-sm font-bold text-white hover:bg-violet-700"><Copy size={14}/> Copy prompt</button><button onClick={save} className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50"><Check size={14}/> Save prompt</button><button onClick={download} className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50"><Download size={14}/> Export .md</button></div>
          </div>}
        </div>
      </section>
      <aside className="space-y-4">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div className="flex items-center gap-2 text-sm font-bold text-slate-900"><FileText size={16} className="text-violet-600"/> What this template creates</div><p className="mt-2 text-sm leading-6 text-slate-500">{template.outcome}</p><div className="mt-4 space-y-3">{template.deliverables.map((item,index)=><div key={item} className="flex items-start gap-2.5 text-xs leading-5 text-slate-600"><span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-violet-50 text-[10px] font-bold text-violet-700">{index+1}</span>{item}</div>)}</div></section>
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div className="flex items-center gap-2 text-sm font-bold text-slate-900"><Check size={16} className="text-emerald-600"/> Quality checks</div><div className="mt-3 space-y-2.5">{template.quality.map(item=><div key={item} className="flex items-start gap-2 text-xs leading-5 text-slate-500"><span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500"/>{item}</div>)}</div></section>
        <section className="rounded-2xl bg-[#211d3d] p-5 text-white"><div className="text-sm font-bold">One engine. Specialist workflows.</div><p className="mt-2 text-xs leading-5 text-white/60">This template is purpose-built for its task. PromptForge structures the brief differently for each discipline instead of sending every idea through the same generic form.</p><Link href="/engine" className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-violet-200">Meet PromptForge Engine <ChevronRight size={13}/></Link></section>
      </aside>
    </div>
    {toast&&<div role="status" className="fixed bottom-5 right-5 z-50 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-xl">{toast}</div>}
  </div>;
}
