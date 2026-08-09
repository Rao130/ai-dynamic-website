"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Building2, ImagePlus, Sparkles, Wand2 } from "lucide-react";
import { Container } from "@/components/ui/Layout";
import { useAllIndustries, useIndustry, type WebsiteCustomization } from "@/context/IndustryContext";
import { isSafeCanvaUrl } from "@/lib/security";

const motionOptions: { id: WebsiteCustomization["motion"]; label: string }[] = [{ id: "calm", label: "Calm" }, { id: "dynamic", label: "Dynamic" }, { id: "cinematic", label: "Cinematic" }];
const threeDOptions: { id: WebsiteCustomization["threeD"]; label: string }[] = [{ id: "off", label: "Clean / No 3D" }, { id: "simple", label: "Simple 3D" }, { id: "heavy", label: "Heavy 3D" }, { id: "immersive", label: "Immersive 3D" }];

function readImage(file: File) {
  return new Promise<string>((resolve, reject) => {
    if (file.size > 2_500_000) return reject(new Error("Please choose an image under 2.5 MB."));
    if (!new Set(["image/avif", "image/jpeg", "image/png", "image/webp"]).has(file.type)) {
      return reject(new Error("Please use a PNG, JPG, WebP, or AVIF image."));
    }
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function CreateWebsitePage() {
  const router = useRouter();
  const industries = useAllIndustries();
  const { createWebsite, setCustomAssets, updateCustomization, customization, setIndustryId } = useIndustry();
  const [selectedIndustryId, setSelectedIndustryId] = useState(industries[0]?.id ?? "");
  const [businessName, setBusinessName] = useState("");
  const [tagline, setTagline] = useState("");
  const [canvaUrl, setCanvaUrl] = useState("");
  const [heroImage, setHeroImage] = useState("");
  const [aboutImage, setAboutImage] = useState("");
  const [galleryImages, setGalleryImages] = useState<string[]>([]);
  const [uploadError, setUploadError] = useState("");
  const selected = industries.find((item) => item.id === selectedIndustryId);

  // Creating a website starts from a neutral workspace. It must not reopen
  // whichever industry demo the visitor viewed previously.
  useEffect(() => {
    setIndustryId(null);
  }, [setIndustryId]);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!selected || !businessName.trim()) return;
    if (canvaUrl.trim() && !isSafeCanvaUrl(canvaUrl.trim())) {
      setUploadError("Please use a public https://www.canva.com design link.");
      return;
    }
    const response = await fetch("/api/websites", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ businessName: businessName.trim(), industryId: selected.id, tagline: tagline.trim() }) });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
      setUploadError(result.error ?? "Please sign in before creating your website.");
      return;
    }
    setCustomAssets({ industryId: selected.id, heroImage: heroImage || undefined, aboutImage: aboutImage || undefined, galleryImages: galleryImages.length ? galleryImages : undefined, canvaUrl: canvaUrl.trim() || undefined });
    createWebsite(selected.id, businessName.trim(), tagline.trim());
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-surface pb-24 pt-32">
      <Container className="max-w-5xl">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-ink-muted hover:text-brand-primary"><ArrowLeft className="h-4 w-4" /> Back to home</Link>
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_0.85fr]">
          <form onSubmit={submit} className="customizable-card rounded-[2rem] border border-ink/10 bg-surface p-6 shadow-glass sm:p-9">
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-primary/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-brand-primary"><Sparkles className="h-4 w-4" /> Website creator</span>
            <h1 className="mt-5 font-heading text-4xl font-bold text-ink">Create your website direction.</h1>
            <p className="mt-3 text-ink-muted">Choose an industry and add your business details. We will save it as your own project; preview is always your choice from the dashboard.</p>
            <label className="mt-8 block text-sm font-bold text-ink">Your business name</label>
            <input required value={businessName} onChange={(event) => setBusinessName(event.target.value)} placeholder="e.g. Bluebird Bakery" className="mt-2 w-full rounded-brand border border-ink/10 bg-surface-muted px-4 py-3 text-ink outline-none focus:ring-2 focus:ring-brand-primary" />
            <label className="mt-5 block text-sm font-bold text-ink">Your industry</label>
            <select value={selectedIndustryId} onChange={(event) => setSelectedIndustryId(event.target.value)} className="mt-2 w-full rounded-brand border border-ink/10 bg-surface-muted px-4 py-3 text-ink outline-none focus:ring-2 focus:ring-brand-primary">
              {industries.map((item) => <option key={item.id} value={item.id}>{item.category} — {item.companyName}</option>)}
            </select>
            <label className="mt-5 block text-sm font-bold text-ink">Tagline <span className="font-normal text-ink-muted">(optional)</span></label>
            <input value={tagline} onChange={(event) => setTagline(event.target.value)} placeholder="e.g. Freshly made for your everyday moments." className="mt-2 w-full rounded-brand border border-ink/10 bg-surface-muted px-4 py-3 text-ink outline-none focus:ring-2 focus:ring-brand-primary" />
            <div className="mt-8 border-t border-ink/10 pt-7">
              <div className="flex items-center gap-2"><ImagePlus className="h-5 w-5 text-brand-primary" /><h2 className="font-heading text-xl font-bold text-ink">Add your visuals</h2></div>
              <p className="mt-1 text-sm text-ink-muted">Upload original images (max 2.5 MB each) to replace the template hero, about, and gallery visuals.</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <label className="cursor-pointer rounded-brand border border-dashed border-ink/20 bg-surface-muted/50 p-4 text-sm font-semibold text-ink hover:border-brand-primary">Hero image<input type="file" accept="image/*" className="sr-only" onChange={async (event) => { const file = event.target.files?.[0]; if (!file) return; try { setHeroImage(await readImage(file)); setUploadError(""); } catch (error) { setUploadError(error instanceof Error ? error.message : "Image upload failed."); } }} /><span className="mt-1 block text-xs font-normal text-ink-muted">{heroImage ? "Added ✓" : "Choose image"}</span></label>
                <label className="cursor-pointer rounded-brand border border-dashed border-ink/20 bg-surface-muted/50 p-4 text-sm font-semibold text-ink hover:border-brand-primary">About image<input type="file" accept="image/*" className="sr-only" onChange={async (event) => { const file = event.target.files?.[0]; if (!file) return; try { setAboutImage(await readImage(file)); setUploadError(""); } catch (error) { setUploadError(error instanceof Error ? error.message : "Image upload failed."); } }} /><span className="mt-1 block text-xs font-normal text-ink-muted">{aboutImage ? "Added ✓" : "Choose image"}</span></label>
              </div>
              <label className="mt-3 block cursor-pointer rounded-brand border border-dashed border-ink/20 bg-surface-muted/50 p-4 text-sm font-semibold text-ink hover:border-brand-primary">Gallery images (up to 4)<input type="file" accept="image/*" multiple className="sr-only" onChange={async (event) => { try { const files = Array.from(event.target.files ?? []).slice(0, 4); setGalleryImages(await Promise.all(files.map(readImage))); setUploadError(""); } catch (error) { setUploadError(error instanceof Error ? error.message : "Image upload failed."); } }} /><span className="mt-1 block text-xs font-normal text-ink-muted">{galleryImages.length ? `${galleryImages.length} added ✓` : "Choose images"}</span></label>
              {uploadError && <p className="mt-2 text-xs font-semibold text-red-500">{uploadError}</p>}
              <label className="mt-4 block text-sm font-bold text-ink">Canva public design link <span className="font-normal text-ink-muted">(optional)</span></label>
              <input type="url" value={canvaUrl} onChange={(event) => setCanvaUrl(event.target.value)} placeholder="Paste a public Canva share or embed link" className="mt-2 w-full rounded-brand border border-ink/10 bg-surface-muted px-4 py-3 text-ink outline-none focus:ring-2 focus:ring-brand-primary" />
            </div>
            <div className="mt-8 border-t border-ink/10 pt-7">
              <div className="flex items-center gap-2"><Wand2 className="h-5 w-5 text-brand-primary" /><h2 className="font-heading text-xl font-bold text-ink">Motion & 3D direction</h2></div>
              <p className="mt-1 text-sm text-ink-muted">These choices immediately shape your personalized live demo.</p>
              <p className="mt-4 text-sm font-bold text-ink">Animation motion</p><div className="mt-2 flex flex-wrap gap-2">{motionOptions.map((option) => <button type="button" key={option.id} onClick={() => updateCustomization({ motion: option.id })} className={`rounded-full px-4 py-2 text-sm font-bold ${customization.motion === option.id ? "bg-brand-primary text-white" : "bg-surface-muted text-ink"}`}>{option.label}</button>)}</div>
              <p className="mt-4 text-sm font-bold text-ink">3D graphics</p><div className="mt-2 flex flex-wrap gap-2">{threeDOptions.map((option) => <button type="button" key={option.id} onClick={() => updateCustomization({ threeD: option.id })} className={`rounded-full px-4 py-2 text-sm font-bold ${customization.threeD === option.id ? "bg-brand-primary text-white" : "bg-surface-muted text-ink"}`}>{option.label}</button>)}</div>
            </div>
            <button type="submit" className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-brand bg-brand-gradient px-6 py-4 font-bold text-white shadow-glow-primary transition-transform hover:-translate-y-0.5">Create my website <ArrowRight className="h-4 w-4" /></button>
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
