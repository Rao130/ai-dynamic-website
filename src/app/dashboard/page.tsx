"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ExternalLink, LayoutDashboard, LogOut, Pencil, Plus, Settings, Trash2 } from "lucide-react";
import { useIndustry, type WebsiteProject } from "@/context/IndustryContext";

export default function DashboardPage() {
  const router = useRouter();
  const { projects, removeProject, createWebsite, replaceProjects } = useIndustry();
  const [state, setState] = useState<{ configured?: boolean; user?: { email?: string } | null } | null>(null);
  useEffect(() => {
    fetch("/api/me").then((response) => response.json()).then(async (next) => {
      setState(next);
      if (!next.user) return;
      const response = await fetch("/api/websites");
      const data = await response.json().catch(() => ({}));
      if (response.ok && Array.isArray(data.projects)) replaceProjects(data.projects);
    }).catch(() => setState({ configured: false }));
  }, [replaceProjects]);

  const openProject = (project: WebsiteProject) => {
    createWebsite(project.industryId, project.businessName, project.tagline);
    router.push(`/?industry=${project.industryId}`);
  };
  const deleteProject = async (project: WebsiteProject) => {
    if (state?.user) {
      const response = await fetch(`/api/websites/${project.id}`, { method: "DELETE" });
      if (!response.ok) return;
    }
    removeProject(project.id);
  };

  return <main className="min-h-screen bg-surface px-6 pb-20 pt-28"><div className="mx-auto max-w-6xl">
    <header className="flex flex-wrap items-start justify-between gap-5"><div><p className="text-sm text-ink-muted">{state?.user?.email ?? "Local studio workspace"}</p><h1 className="font-heading text-4xl font-bold text-ink">Your website studio</h1><p className="mt-2 text-ink-muted">Create, edit, preview and customize your website projects.</p></div><div className="flex items-center gap-3"><Link href="/create" className="inline-flex items-center gap-2 rounded-brand bg-brand-gradient px-5 py-3 text-sm font-bold text-white"><Plus className="h-4 w-4" /> New website</Link>{state?.user && <button onClick={() => fetch("/api/auth/signout", { method: "POST" }).then(() => location.assign("/"))} className="inline-flex items-center gap-2 text-sm font-bold text-ink-muted"><LogOut className="h-4 w-4" /> Sign out</button>}</div></header>
    {!state?.configured && <div className="mt-8 rounded-brand border border-amber-400/30 bg-amber-50 px-5 py-4 text-sm text-amber-950">You are using the local demo workspace. Connect Supabase to sync projects, users and assets securely across devices.</div>}
    <section className="mt-10"><div className="flex items-center gap-2"><LayoutDashboard className="h-5 w-5 text-brand-primary" /><h2 className="font-heading text-2xl font-bold text-ink">Your projects</h2></div>{projects.length === 0 ? <div className="mt-5 rounded-[1.5rem] border border-dashed border-ink/20 bg-surface-muted/40 p-10 text-center"><p className="font-semibold text-ink">No websites created yet.</p><Link href="/create" className="mt-4 inline-block font-bold text-brand-primary">Create your first website →</Link></div> : <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{projects.map((project) => <article key={project.id} className="rounded-[1.5rem] border border-ink/10 bg-surface p-6 shadow-sm"><span className="rounded-full bg-brand-primary/10 px-3 py-1 text-xs font-bold text-brand-primary">{project.status}</span><h3 className="mt-6 font-heading text-2xl font-bold text-ink">{project.businessName}</h3><p className="mt-2 min-h-10 text-sm text-ink-muted">{project.tagline || "No tagline added yet."}</p><p className="mt-4 text-xs text-ink-muted">{project.industryId} · {new Date(project.createdAt).toLocaleDateString()}</p><div className="mt-6 flex gap-3"><button onClick={() => openProject(project)} className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-primary"><ExternalLink className="h-4 w-4" /> Open</button><Link href={`/dashboard/${project.id}`} className="inline-flex items-center gap-1.5 text-sm font-bold text-ink-muted hover:text-brand-primary"><Pencil className="h-4 w-4" /> Edit</Link><button onClick={() => deleteProject(project)} className="ml-auto text-ink-muted hover:text-red-500" aria-label={`Delete ${project.businessName}`}><Trash2 className="h-4 w-4" /></button></div></article>)}</div>}</section>
    <section className="mt-12 grid gap-5 md:grid-cols-2"><Link href="/customize" className="rounded-[1.5rem] border border-ink/10 bg-surface p-6 transition hover:-translate-y-1"><Settings className="h-7 w-7 text-brand-primary" /><h2 className="mt-8 font-heading text-2xl font-bold text-ink">Customize your design</h2><p className="mt-2 text-ink-muted">Control your brand, photos, animations, 3D graphics and visual theme.</p></Link><div className="rounded-[1.5rem] border border-ink/10 bg-surface p-6"><LayoutDashboard className="h-7 w-7 text-brand-primary" /><h2 className="mt-8 font-heading text-2xl font-bold text-ink">Cloud publishing</h2><p className="mt-2 text-ink-muted">Connect Supabase and Vercel to sync projects, publish versions and attach custom domains.</p></div></section>
  </div></main>;
}
