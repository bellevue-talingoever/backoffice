"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/button";
import { cn } from "@/lib/cn";
import { withBase } from "@/lib/base-path";

const inputClass =
  "w-full rounded-[var(--radius-input)] border border-line-strong bg-black px-4 py-4 text-base text-foreground placeholder:text-muted-2 transition-colors focus:border-accent";

const fieldNames: Record<string, string> = {
  naam: "je naam",
  email: "je e-mailadres",
  telefoon: "je telefoonnummer",
  bericht: "je bericht",
  tijd: "een tijd",
  bedrijf: "je bedrijf",
  aantalPersonen: "het aantal personen",
};

function FieldLabel({ children, hint }: { children: React.ReactNode; hint?: string }) {
  return (
    <span className="label-caps text-muted-2">
      {children}
      {hint && <span className="normal-case"> ({hint})</span>}
    </span>
  );
}

type FieldProps = { label: string; name: string; error?: string; hint?: string } & React.InputHTMLAttributes<HTMLInputElement>;

function Field({ label, name, error, hint, type = "text", ...rest }: FieldProps) {
  return (
    <label className="flex flex-col gap-3">
      <FieldLabel hint={hint}>{label}</FieldLabel>
      <input name={name} type={type} aria-invalid={!!error || undefined} className={cn(inputClass, error && "border-danger")} {...rest} />
      {error && <span className="text-sm text-danger">{error}</span>}
    </label>
  );
}

function TextArea({ label, name, error, hint, rows = 5, ...rest }: { label: string; name: string; error?: string; hint?: string } & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <label className="flex flex-col gap-3">
      <FieldLabel hint={hint}>{label}</FieldLabel>
      <textarea name={name} rows={rows} aria-invalid={!!error || undefined} className={cn(inputClass, error && "border-danger")} {...rest} />
      {error && <span className="text-sm text-danger">{error}</span>}
    </label>
  );
}

function messageFor(el: HTMLInputElement | HTMLTextAreaElement) {
  const what = fieldNames[el.name] ?? "dit veld";
  const v = el.validity;
  if (v.valueMissing) return `Vul ${what} in.`;
  if (v.typeMismatch && el.type === "email") return "Dit lijkt geen geldig e-mailadres.";
  if (v.tooShort) return `Vertel iets meer, minimaal ${el.minLength} tekens.`;
  if (v.tooLong) return "Dit is aan de lange kant, kort het even in.";
  if (v.rangeUnderflow || v.rangeOverflow) return "Dit aantal kunnen we niet verwerken.";
  if (v.patternMismatch && el.name === "telefoon") return "Gebruik alleen cijfers, spaties en + ( ) -.";
  return "Controleer dit veld.";
}

export function ContactForm({ type = "contact", className, title }: { type?: "contact" | "partner"; className?: string; title?: string }) {
  const [status, setStatus] = useState<"idle" | "submitting" | "error" | "success">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data: Record<string, FormDataEntryValue> = Object.fromEntries(new FormData(form).entries());
    data.type = type;
    if (type === "partner" && !data.aantalPersonen) delete data.aantalPersonen;
    setFormError(null);

    const found: Record<string, string> = {};
    for (const el of Array.from(form.elements) as (HTMLInputElement | HTMLTextAreaElement)[]) {
      if (el.name && el.name !== "website" && typeof el.checkValidity === "function" && !el.validity.valid && !found[el.name]) found[el.name] = messageFor(el);
    }
    if (Object.keys(found).length > 0) {
      setErrors(found);
      setStatus("error");
      form.querySelector<HTMLElement>(`[name="${Object.keys(found)[0]}"]`)?.focus();
      return;
    }
    setErrors({});
    setStatus("submitting");
    try {
      const res = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (res.status === 422) {
        const body = await res.json();
        const issues: Record<string, string> = {};
        for (const issue of body.issues ?? []) {
          const key = String(issue.path?.[0] ?? "form");
          if (!issues[key]) issues[key] = issue.message;
        }
        setErrors(issues);
        setStatus("error");
        if (Object.keys(issues).length === 0) setFormError("Controleer de ingevulde gegevens en probeer het opnieuw.");
        return;
      }
      if (!res.ok) throw new Error(`Status ${res.status}`);
      setStatus("success");
    } catch {
      setStatus("error");
      setFormError("Versturen lukte niet. Probeer het nog een keer of bel ons even.");
    }
  }

  if (status === "success")
    return (
      <div role="status" className="flex flex-col items-start gap-3 rounded-[var(--radius-lg)] border border-accent-line bg-accent-soft p-8">
        <span className="title-card">Bedankt, je bericht staat bij ons binnen</span>
        <p className="text-sm leading-relaxed text-muted">We nemen zo snel mogelijk contact met je op, meestal binnen één werkdag.</p>
      </div>
    );

  return (
    <form onSubmit={onSubmit} noValidate className={cn("relative flex flex-col gap-6 rounded-[var(--radius-card)] border border-line bg-surface p-6 sm:p-10", className)}>
      {title && <h2 className="title-section">{title}</h2>}
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Naam" name="naam" error={errors.naam} autoComplete="name" placeholder="Jouw naam" required minLength={2} maxLength={80} />
        <Field label="E-mail" name="email" type="email" error={errors.email} autoComplete="email" placeholder="e-mailadres" required />
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Telefoon" name="telefoon" type="tel" hint="optioneel" error={errors.telefoon} autoComplete="tel" pattern="[0-9+()\s-]*" maxLength={30} />
        {type === "partner" ? <Field label="Bedrijf" name="bedrijf" hint="optioneel" error={errors.bedrijf} /> : null}
      </div>
      {type === "partner" && (
        <Field label="Aantal personen" name="aantalPersonen" type="number" inputMode="numeric" min={2} max={500} hint="optioneel" error={errors.aantalPersonen} />
      )}
      <TextArea label="Bericht" name="bericht" error={errors.bericht} placeholder="Waar kunnen we je mee helpen?" rows={6} required minLength={10} maxLength={2000} />
      {/* honeypot tegen spam */}
      <div aria-hidden="true" className="absolute left-[-9999px]">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {formError && (
        <p role="alert" className="text-sm text-danger">
          {formError}
        </p>
      )}
      <Button type="submit" size="lg" fullWidth disabled={status === "submitting"}>
        {status === "submitting" ? "Bezig met versturen…" : "Versturen"}
        {status !== "submitting" && <Send className="size-4" aria-hidden="true" />}
      </Button>
      <p className="text-xs text-muted-2">
        We gebruiken je gegevens alleen om te reageren op je bericht. Zie ons{" "}
        <a href={withBase("/privacy")} className="underline underline-offset-4 hover:text-accent">
          privacybeleid
        </a>
        .
      </p>
    </form>
  );
}
