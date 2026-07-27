"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Building2, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Layout";
import { useAllIndustries, useIndustry } from "@/context/IndustryContext";

export default function CreateWebsitePage() {
  const router = useRouter();
  const industries = useAllIndustries();
  const { createWebsite } = useIndustry();
  const [industryId, setIndustryId] = useState(industries[0]?.id ?? "");
  const [businessName, setBusinessName] = useState("");
  const [tagline, setTagline] = useState("");
  const selected = industries.find((item) => item.id === industryId);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!selected || !businessName.trim()) return;
    createWebsite(selected.id, businessName.trim(), tagline.trim());
    router.push(`/?industry=${selected.id}`);
  };

  return (
    <div className="min-h-screen bg-surface pb-24 pt-32">
      <Container className="max-w-5xl">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-ink-muted hover:text-brand-primary"><ArrowLeft className="h-4 w-4" /> Back to home</Link>
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_0.85fr]">
          <form onSubmit={submit} className="customizable-card rounded-[2rem] border border-ink/10 bg-surface p-6 shadow-glass sm:p-9">
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-primary/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-brand-primary"><Sparkles className="h-4 w-4" /> Website creator</span>
            <h1 className="mt-5 font-heading text-4xl font-bold text-ink">Create your website direction.</h1>
            <p className="mt-3 text-ink-muted">Choose an industry, add your business details, then open a personalized live demo. You can fine-tune its design afterwards.</p>
            <label className="mt-8 block text-sm font-bold text-ink">Your business name</label>
            <input required value={businessName} onChange={(event) => setBusinessName(event.target.value)} placeholder="e.g. Bluebird Bakery" className="mt-2 w-full rounded-brand border border-ink/10 bg-surface-muted px-4 py-3 text-ink outline-none focus:ring-2 focus:ring-brand-primary" />
            <label className="mt-5 block text-sm font-bold text-ink">Your industry</label>
            <select value={industryId} onChange={(event) => setIndustryId(event.target.value)} className="mt-2 w-full rounded-brand border border-ink/10 bg-surface-muted px-4 py-3 text-ink outline-none focus:ring-2 focus:ring-brand-primary">
              {industries.map((item) => <option key={item.id} value={item.id}>{item.category} — {item.companyName}</option>)}
            </select>
            <label className="mt-5 block text-sm font-bold text-ink">Tagline <span className="font-normal text-ink-muted">(optional)</span></label>
            <input value={tagline} onChange={(event) => setTagline(event.target.value)} placeholder="e.g. Freshly made for your everyday moments." className="mt-2 w-full rounded-brand border border-ink/10 bg-surface-muted px-4 py-3 text-ink outline-none focus:ring-2 focus:ring-brand-primary" />
            <button type="submit" className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-brand bg-brand-gradient px-6 py-4 font-bold text-white shadow-glow-primary transition-transform hover:-translate-y-0.5">Create my live demo <ArrowRight className="h-4 w-4" /></button>
          </form>
          <aside className="overflow-hidden rounded-[2rem] bg-brand-gradient p-8 text-white shadow-2xl">
            <Building2 className="h-9 w-9 text-white/75" />
            <p className="mt-12 text-xs font-bold uppercase tracking-[0.18em] text-white/70">Your starting point</p>
            <h2 className="mt-3 font-heading text-4xl font-bold">{businessName || selected?.companyName}</h2>
            <p className="mt-4 text-white/85">{tagline || selected?.tagline}</p>
            <div className="mt-10 rounded-brand border border-white/15 bg-white/10 p-5 backdrop-blur-xl">
              <p className="text-sm font-semibold">Included in your demo</p>
              <ul className="mt-4 space-y-2 text-sm text-white/80"><li>• Industry-specific website content</li><li>• Theme and color customization</li><li>• Scroll animations and cinematic motion</li><li>• Light and dark mode</li></ul>
            </div>
          </aside>
        </div>
      </Container>
    </div>
  );
}
