"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, Sparkles, Globe2, Image, Film, Code2, PenTool, SearchCheck, PenLine, Presentation, Layers3 } from "lucide-react";
import { PROMPT_TEMPLATES } from "@/lib/templates";

const icons = [Globe2, Image, Film, Code2, PenTool, SearchCheck, PenLine, Presentation];
const filters = ["All", ...Array.from(new Set(PROMPT_TEMPLATES.map((template)=>template.category)))];

export function TemplateGallery() {
  const [query,setQuery]=useState("");
  const [filter,setFilter]=useState("All");
  const items=useMemo(()=>PROMPT_TEMPLATES.filter((template)=>(filter==="All"||template.category===filter)&&(template.name+" "+template.description+" "+template.short).toLowerCase().includes(query.toLowerCase())),[filter,query]);
  return <div className="space-y-6">
    <section className="relative overflow-hidden rounded-[26px] bg-[#211d3d] p-7 text-white sm:p-9"><div className="absolute -right-10 -top-20 h-64 w-64 rounded-full border border-white/10"/><div className="absolute right-24 top-16 h-40 w-40 rounded-full border border-white/10"/><div className="relative max-w-2xl"><div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-bold tracking-wider text-violet-100"><Sparkles size={13}/> SPECIALIST WORKFLOWS</div><h2 className="mt-5 text-3xl font-semibold tracking-[-.05em] sm:text-4xl">Not one generic form.<br/><span className="text-violet-300">A workflow for every craft.</span></h2><p className="mt-3 max-w-xl text-sm leading-6 text-white/65">Every template has its own questions, expertise, deliverables and quality checks. Pick the kind of work you want to do and start with the right brief.</p></div></section>
    <div className="flex flex-col gap-3"><div className="relative max-w-md"><Search size={16} className="absolute left-3 top-3 text-slate-400"/><input value={query} onChange={event=>setQuery(event.target.value)} placeholder="Search workflows..." className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm outline-none focus:border-violet-400 focus:ring-4 focus:ring-violet-100"/></div><div className="flex flex-wrap gap-2">{filters.map(item=><button key={item} onClick={()=>setFilter(item)} className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${filter===item?"bg-violet-600 text-white":"border border-slate-200 bg-white text-slate-500 hover:border-violet-200 hover:text-violet-700"}`}>{item}</button>)}</div></div>
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{items.map((template,index)=>{const Icon=icons[index%icons.length];return <Link key={template.slug} href={`/templates/${template.slug}`} className="group flex min-h-[250px] flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_2px_12px_rgba(20,25,50,.025)] transition duration-200 hover:-translate-y-1 hover:border-violet-200 hover:shadow-[0_16px_40px_rgba(35,25,75,.09)]"><div className="flex items-center justify-between"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-700"><Icon size={20}/></span><ArrowUpRight size={17} className="text-slate-300 transition group-hover:text-violet-600"/></div><div className="mt-5 text-[10px] font-bold uppercase tracking-[.13em] text-violet-700">{template.category}</div><h3 className="mt-2 text-lg font-bold tracking-tight text-slate-900">{template.name}</h3><p className="mt-2 flex-1 text-sm leading-6 text-slate-500">{template.short}</p><div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4"><span className="text-xs font-bold text-slate-700">Open specialist workflow</span><span className="text-xs font-bold text-violet-700">Start <ArrowUpRight size={13} className="ml-1 inline"/></span></div></Link>})}</div>
    {!items.length&&<div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-sm text-slate-500">No workflows match this search. Try another term or category.</div>}
  </div>;
}
