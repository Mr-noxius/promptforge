import { notFound } from "next/navigation";
import { TemplateWorkbench } from "@/components/template-workbench";
import { getPromptTemplate, PROMPT_TEMPLATES } from "@/lib/templates";

export function generateStaticParams(){return PROMPT_TEMPLATES.map((template)=>({slug:template.slug}));}
export default async function TemplatePage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;
 const template=getPromptTemplate(slug);
 if(!template) notFound();
 return <TemplateWorkbench template={template}/>;
}
