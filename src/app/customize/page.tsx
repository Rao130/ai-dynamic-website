"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Check, MonitorPlay, Palette, RotateCcw, Sparkles, Wand2 } from "lucide-react";
import { Container } from "@/components/ui/Layout";
import { useAllIndustries, useIndustry, type WebsiteCustomization } from "@/context/IndustryContext";

const OPTIONS: { key: keyof WebsiteCustomization; label: string; description: string; values: { id: string; label: string }[] }[] = [
  { key: "colorMode", label: "Color direction", description: "Keep the original brand or apply a new campaign palette.", values: [{ id: "original", label: "Original" }, { id: "ocean", label: "Ocean" }, { id: "violet", label: "Violet" }, { id: "sunset", label: "Sunset" }, { id: "forest", label: "Forest" }] },
  { key: "shape", label: "Shape language", description: "Control how friendly or editorial the interface feels.", values: [{ id: "soft", label: "Soft" }, { id: "round", label: "Round" }, { id: "sharp", label: "Sharp" }] },
  { key: "visualStyle", label: "Visual treatment", description: "Choose a clean system, glass layers, or an aurora atmosphere.", values: [{ id: "clean", label: "Clean" }, { id: "glass", label: "Glass" }, { id: "aurora", label: "Aurora" }] },
  { key: "motion", label: "Motion direction", description: "From understated movement to a cinematic animated hero.", values: [{ id: "calm", label: "Calm" }, { id: "dynamic", label: "Dynamic" }, { id: "cinematic", label: "Cinematic" }] },
  { key: "threeD", label: "3D graphics", description: "Add a 3D visual world across the full website. Immersive mode is the highest-impact showcase experience.", values: [{ id: "off", label: "Off" }, { id: "simple", label: "Simple 3D" }, { id: "heavy", label: "Heavy 3D" }, { id: "immersive", label: "Immersive 3D" }] },
  { key: "threeDStyle", label: "3D animation style", description: "Use an industry-aware scene, or select a universal visual world for every section.", values: [{ id: "auto", label: "Industry Scene" }, { id: "orbit", label: "Orbit" }, { id: "prism", label: "Prism" }, { id: "particles", label: "Particle Field" }] },
];

export default function CustomizePage() {
  const industries = useAllIndustries();
  const { industry, customization, updateCustomization, resetCustomization, setIndustryId } = useIndustry();

  useEffect(() => {
    if (!industry && industries[0]) setIndustryId(industries[0].id);
  }, [industry, industries, setIndustryId]);

  return (
    <div className="min-h-screen bg-surface pb-24 pt-32">
      <Container>
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-ink-muted transition-colors hover:text-brand-primary">
          <ArrowLeft className="h-4 w-4" /> Back to demos
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-primary/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-brand-primary">
              <Wand2 className="h-4 w-4" /> Live website customizer
            </span>
            <h1 className="mt-5 font-heading text-4xl font-bold tracking-tight text-ink sm:text-6xl">Make every demo feel like your brand.</h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-muted">Experiment with premium color systems, visual treatments, and cinematic motion. Every choice applies live to the selected demo and is remembered on this device.</p>

            <label className="mt-10 block text-sm font-bold text-ink">Choose a website to customize</label>
            <select value={industry?.id ?? ""} onChange={(event) => setIndustryId(event.target.value)} className="mt-3 w-full max-w-xl rounded-brand border border-ink/10 bg-surface-muted px-4 py-3 text-ink outline-none ring-brand-primary focus:ring-2">
              {industries.map((item) => <option key={item.id} value={item.id}>{item.companyName} — {item.category}</option>)}
            </select>

            <div className="mt-8 grid gap-5">
              {OPTIONS.map((option) => (
                <section key={option.key} className="customizable-card rounded-brand border border-ink/10 bg-surface p-5 shadow-glass">
                  <div className="flex items-start gap-3">
                    {option.key === "colorMode" ? <Palette className="mt-0.5 h-5 w-5 text-brand-primary" /> : option.key === "motion" ? <MonitorPlay className="mt-0.5 h-5 w-5 text-brand-primary" /> : <Sparkles className="mt-0.5 h-5 w-5 text-brand-primary" />}
                    <div>
                      <h2 className="font-heading text-lg font-bold text-ink">{option.label}</h2>
                      <p className="mt-1 text-sm text-ink-muted">{option.description}</p>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {option.values.map((value) => {
                      const active = customization[option.key] === value.id;
                      return <button key={value.id} onClick={() => updateCustomization({ [option.key]: value.id } as Partial<WebsiteCustomization>)} className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-semibold transition ${active ? "border-brand-primary bg-brand-primary text-white" : "border-ink/10 bg-surface-muted text-ink hover:border-brand-primary/50"}`}>
                        {active && <Check className="h-3.5 w-3.5" />}{value.label}
                      </button>;
                    })}
                  </div>
                </section>
              ))}
            </div>
          </div>

          <aside className="sticky top-28 overflow-hidden rounded-[2rem] border border-ink/10 bg-surface-muted p-3 shadow-2xl">
            <div className="rounded-[1.4rem] bg-brand-gradient p-7 text-white">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/70">Live preview</p>
              <h2 className="mt-3 font-heading text-3xl font-bold">{industry?.companyName ?? "Your website"}</h2>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/85">{industry?.tagline ?? "Choose a demo to begin."}</p>
              <div className="mt-8 rounded-brand border border-white/15 bg-white/10 p-4 backdrop-blur-xl">
                <p className="text-xs text-white/70">Current direction</p>
                <p className="mt-1 font-semibold capitalize">{customization.visualStyle} · {customization.motion} motion</p>
              </div>
            </div>
            <div className="flex gap-3 p-3">
              <Link href="/" className="flex-1 rounded-brand bg-ink px-4 py-3 text-center text-sm font-bold text-surface transition-opacity hover:opacity-90">View live site</Link>
              <button onClick={resetCustomization} className="inline-flex items-center justify-center rounded-brand border border-ink/10 px-4 text-ink transition-colors hover:bg-surface">
                <RotateCcw className="h-4 w-4" /><span className="sr-only">Reset customizations</span>
              </button>
            </div>
          </aside>
        </div>
      </Container>
    </div>
  );
}
