"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, ExternalLink, Save } from "lucide-react";
import { useIndustry } from "@/context/IndustryContext";

export default function ProjectEditorPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { projects, updateProject, createWebsite } = useIndustry();
  const project = projects.find((item) => item.id === params.id);
  const [name, setName] = useState("");
  const [tagline, setTagline] = useState("");
  const [status, setStatus] = useState<"draft" | "ready">("draft");
  useEffect(() => { if (project) { setName(project.businessName); setTagline(project.tagline); setStatus(project.status); } }, [project]);
  if (!project) return <main className="min-h-screen bg-surface p-28 text-center"><h1 className="font-heading text-3xl font-bold text-ink">Project not found</h1><Link href="/dashboard" className="mt-5 inline-block font-bold text-brand-primary">Back to dashboard</Link></main>;
  const save = (event: FormEvent) => { event.preventDefault(); updateProject(project.id, { businessName: name.trim() || project.businessName, tagline: tagline.trim(), status }); };
  const preview = () => { createWebsite(project.industryId, name.trim() || project.businessName, tagline.trim()); router.push(`/?industry=${project.industryId}`); };
  return <main className="min-h-screen bg-surface px-6 pb-20 pt-28"><div className="mx-auto max-w-2xl"><Link href="/dashboard" className="inline-flex items-center gap-2 text-sm font-bold text-ink-muted hover:text-brand-primary"><ArrowLeft className="h-4 w-4" /> Dashboard</Link><h1 className="mt-8 font-heading text-4xl font-bold text-ink">Edit project</h1><p className="mt-2 text-ink-muted">Update the core details for this {project.industryId} website.</p><form onSubmit={save} className="mt-8 rounded-[1.5rem] border border-ink/10 bg-surface p-7 shadow-sm"><label className="block text-sm font-bold text-ink">Business name<input value={name} onChange={(event) => setName(event.target.value)} maxLength={120} className="mt-2 w-full rounded-brand border border-ink/10 bg-surface-muted px-4 py-3 text-ink" /></label><label className="mt-5 block text-sm font-bold text-ink">Tagline<input value={tagline} onChange={(event) => setTagline(event.target.value)} maxLength={180} className="mt-2 w-full rounded-brand border border-ink/10 bg-surface-muted px-4 py-3 text-ink" /></label><label className="mt-5 block text-sm font-bold text-ink">Project status<select value={status} onChange={(event) => setStatus(event.target.value as "draft" | "ready")} className="mt-2 w-full rounded-brand border border-ink/10 bg-surface-muted px-4 py-3 text-ink"><option value="draft">Draft</option><option value="ready">Ready for publishing</option></select></label><div className="mt-8 flex flex-wrap gap-3"><button className="inline-flex items-center gap-2 rounded-brand bg-brand-gradient px-5 py-3 font-bold text-white"><Save className="h-4 w-4" /> Save project</button><button type="button" onClick={preview} className="inline-flex items-center gap-2 rounded-brand border border-ink/10 px-5 py-3 font-bold text-ink"><ExternalLink className="h-4 w-4" /> Preview</button></div></form></div></main>;
}
