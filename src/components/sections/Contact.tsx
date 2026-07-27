"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Clock, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { Container, Section, SectionHeading, GlassCard } from "@/components/ui/Layout";
import { Button } from "@/components/ui/Button";
import { contactFormSchema } from "@/lib/validation";
import type { IndustryContent } from "@/data/types";

type Status = "idle" | "submitting" | "success" | "error";

export function Contact({ industry }: { industry: IndustryContent }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrors({});
    setErrorMessage("");

    const formData = new FormData(e.currentTarget);
    const raw = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      message: String(formData.get("message") ?? ""),
      industryId: industry.id,
      website: String(formData.get("website") ?? ""), // honeypot
    };

    // Client-side validation for instant feedback — server re-validates independently.
    const parsed = contactFormSchema.safeParse(raw);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0];
        if (typeof field === "string" && !fieldErrors[field]) fieldErrors[field] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? "Something went wrong. Please try again.");
      }
      setStatus("success");
      e.currentTarget.reset();
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    industry.contact.mapQuery
  )}&output=embed`;

  return (
    <Section id="contact" muted>
      <Container>
        <SectionHeading
          eyebrow="Contact"
          title="Let's Get In Touch"
          subtitle="Reach out and our team will get back to you shortly."
        />

        <div className="grid gap-10 lg:grid-cols-5">
          {/* Info + map */}
          <div className="space-y-6 lg:col-span-2">
            {[
              { icon: MapPin, label: "Address", value: industry.contact.address },
              { icon: Phone, label: "Phone", value: industry.contact.phone },
              { icon: Mail, label: "Email", value: industry.contact.email },
              { icon: Clock, label: "Hours", value: industry.contact.hours },
            ].map((row) => (
              <div key={row.label} className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary">
                  <row.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-ink-muted">{row.label}</p>
                  <p className="text-sm font-medium text-ink">{row.value}</p>
                </div>
              </div>
            ))}

            <div className="overflow-hidden rounded-2xl border border-white/10">
              <iframe
                title={`Map showing ${industry.companyName}`}
                src={mapSrc}
                width="100%"
                height="240"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale-[20%]"
              />
            </div>
          </div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-3"
            noValidate
          >
            <GlassCard className="border-transparent bg-surface p-8 shadow-sm">
              {/* Honeypot field — hidden from real users, catches simple bots */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="absolute left-[-9999px] h-0 w-0 opacity-0"
              />

              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Full Name" name="name" errors={errors} />
                <Field label="Email" name="email" type="email" errors={errors} />
              </div>
              <div className="mt-5">
                <Field label="Phone (optional)" name="phone" type="tel" errors={errors} />
              </div>
              <div className="mt-5">
                <label className="mb-1.5 block text-xs font-semibold text-ink-muted" htmlFor="message">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  maxLength={2000}
                  placeholder="Tell us a bit about what you need..."
                  className="w-full rounded-xl border border-white/10 bg-surface-muted px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-brand-primary"
                />
                {errors.message && <p className="mt-1.5 text-xs text-red-500">{errors.message}</p>}
              </div>

              <Button type="submit" size="lg" disabled={status === "submitting"} className="mt-6 w-full">
                {status === "submitting" ? (
                  "Sending..."
                ) : (
                  <>
                    Send Message <Send className="h-4 w-4" />
                  </>
                )}
              </Button>

              {status === "success" && (
                <p className="mt-4 flex items-center gap-2 text-sm font-medium text-emerald-500">
                  <CheckCircle2 className="h-4 w-4" /> Thanks! We&apos;ll be in touch shortly.
                </p>
              )}
              {status === "error" && (
                <p className="mt-4 flex items-center gap-2 text-sm font-medium text-red-500">
                  <AlertCircle className="h-4 w-4" /> {errorMessage}
                </p>
              )}
            </GlassCard>
          </motion.form>
        </div>
      </Container>
    </Section>
  );
}

function Field({
  label,
  name,
  type = "text",
  errors,
}: {
  label: string;
  name: string;
  type?: string;
  errors: Record<string, string>;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold text-ink-muted" htmlFor={name}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        className="w-full rounded-xl border border-white/10 bg-surface-muted px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-brand-primary"
      />
      {errors[name] && <p className="mt-1.5 text-xs text-red-500">{errors[name]}</p>}
    </div>
  );
}
