"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, LockKeyhole } from "lucide-react";

export default function AuthPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(""); setMessage("");
    const form = new FormData(event.currentTarget);
    const response = await fetch(`/api/auth/${mode}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: form.get("email"), password: form.get("password") }) });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) return setError(data.error ?? "Something went wrong.");
    if (data.needsEmailConfirmation) return setMessage("Check your email to confirm your account, then sign in.");
    router.push("/dashboard");
  }
  return <main className="min-h-screen bg-surface px-6 py-28"><div className="mx-auto max-w-md rounded-[2rem] border border-ink/10 bg-surface p-8 shadow-glass"><Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-ink-muted hover:text-brand-primary"><ArrowLeft className="h-4 w-4" /> Back home</Link><LockKeyhole className="mt-8 h-8 w-8 text-brand-primary" /><h1 className="mt-4 font-heading text-3xl font-bold text-ink">{mode === "signin" ? "Welcome back" : "Create your studio account"}</h1><form className="mt-7 space-y-4" onSubmit={submit}><input required name="email" type="email" placeholder="Email address" className="w-full rounded-brand border border-ink/10 bg-surface-muted px-4 py-3 text-ink" /><input required name="password" type="password" minLength={8} placeholder="Password (8+ characters)" className="w-full rounded-brand border border-ink/10 bg-surface-muted px-4 py-3 text-ink" /><button className="w-full rounded-brand bg-brand-gradient px-5 py-3 font-bold text-white">{mode === "signin" ? "Sign in" : "Create account"}</button></form>{error && <p className="mt-4 text-sm text-red-500">{error}</p>}{message && <p className="mt-4 text-sm text-emerald-600">{message}</p>}<button className="mt-6 text-sm font-semibold text-brand-primary" onClick={() => setMode(mode === "signin" ? "signup" : "signin")}>{mode === "signin" ? "Need an account? Sign up" : "Already have an account? Sign in"}</button></div></main>;
}
