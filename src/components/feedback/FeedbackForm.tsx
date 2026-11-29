"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useForm, Controller, type Resolver, type FieldValues } from "react-hook-form";
import { validateAnswers } from "@/lib/forms/logic";
import { validateContact } from "@/lib/forms/contact";
import { DEFAULT_STAR_LABELS, type QDef } from "@/lib/forms/types";
import { CONTACT } from "@/lib/contact";
import { cn } from "@/lib/utils";

type Values = FieldValues;
const PER_STEP = 6;
const CONTACT_FIELD: Record<string, string> = { name: "g_full_name", email: "g_email", phone: "g_phone" };

/** Multi-step guest form. Each page is one section of the form; the last step is the guest confirmation. */
export function FeedbackForm({ kind, versionId, questions, preview = false }: { kind: "accommodation"; versionId: string; questions: QDef[]; preview?: boolean }) {
  const steps = useMemo(() => {
    const pages: QDef[][] = [];
    const explicit = questions.some((q) => q.config.newPage);
    for (const q of questions) {
      const cur = pages[pages.length - 1];
      if (!cur || (explicit ? q.config.newPage : cur.length >= PER_STEP)) pages.push([q]); else cur.push(q);
    }
    return pages;
  }, [questions]);
  const total = steps.length + 1; // + guest confirmation
  const [step, setStep] = useState(0);
  const [done, setDone] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  // The same validation code runs here and on the server.
  const resolver: Resolver<Values> = async (values) => {
    const { errors, clean } = validateAnswers(questions, values);
    const c = validateContact({ name: values.g_full_name, phone: values.g_phone, email: values.g_email, consent: !!values.__consent });
    const all: Record<string, { type: string; message: string }> = {};
    for (const [k, m] of Object.entries(errors)) all[k] = { type: "validate", message: m };
    for (const [k, m] of Object.entries(c.errors)) all[CONTACT_FIELD[k] ?? `__${k}`] = { type: "validate", message: m };
    if (!values.__consent) all.__consent = { type: "validate", message: "Please confirm the statement above to send your form." };
    return Object.keys(all).length ? { values: {}, errors: all as never } : { values: { ...clean }, errors: {} };
  };
  const { control, register, trigger, getValues, setError, watch, formState: { errors } } = useForm<Values>({ resolver, mode: "onTouched", defaultValues: {} });

  const last = step === total - 1;
  const fieldsFor = (s: number) => (s < steps.length ? steps[s].map((q) => q.key) : ["__consent"]);
  const go = (n: number) => { setStep(n); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const next = async () => { if (await trigger(fieldsFor(step))) go(step + 1); };

  async function submit() {
    if (preview) return;
    if (!(await trigger())) {
      const firstBad = steps.findIndex((p) => p.some((q) => errors[q.key]));
      if (firstBad >= 0) go(firstBad);
      return;
    }
    setBusy(true); setServerError(null);
    try {
      const v = getValues();
      const answers: Record<string, unknown> = {};
      for (const q of questions) if (v[q.key] !== undefined) answers[q.key] = v[q.key];
      const res = await fetch("/api/feedback", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, versionId, answers, consent: !!v.__consent, website: v.__hp }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) { setDone(data.ref ?? ""); window.scrollTo({ top: 0 }); return; }
      if (res.status === 422 && data.fields) {
        for (const [k, m] of Object.entries(data.fields as Record<string, string>)) setError(k, { message: m });
        const firstBad = steps.findIndex((p) => p.some((q) => (data.fields as Record<string, string>)[q.key]));
        if (firstBad >= 0) go(firstBad);
        setServerError(data.error);
      } else setServerError(data.error || "Something went wrong. Please try again.");
    } catch { setServerError("We could not reach the server. Please check your connection and try again."); }
    finally { setBusy(false); }
  }

  if (done !== null) {
    return (
      <div className="card p-8 text-center sm:p-10" role="status">
        <span aria-hidden className="mx-auto block h-px w-12 bg-clay-400" />
        <h2 className="mt-5 text-2xl">Thank you for sharing your information!</h2>
        <p className="mx-auto mt-3 max-w-md text-ink-soft">Your personal information has been sent to the Arlanda Tours and Travel team. Your comfort, safety and happiness are important to us, and we hope to welcome you back soon.</p>
        {done && done !== "ARL-000000" && <p className="mt-5 text-sm text-ink-mute">Your reference: <span className="font-mono font-semibold text-ink">{done}</span></p>}
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-primary">Back to home</Link>
          <a className="btn-outline" href={CONTACT.facebook} target="_blank" rel="noopener noreferrer">Follow us on Facebook</a>
        </div>
        <p className="mt-6 text-sm italic text-clay-700">Excitement Guaranteed!</p>
      </div>
    );
  }

  const section = !last ? steps[step][0]?.config.section : "Section 10: Guest confirmation";
  const fullName = String(watch("g_full_name") ?? "").trim();
  return (
    <form noValidate onSubmit={(e) => { e.preventDefault(); if (last) submit(); else next(); }} aria-label="Safari guest personal information form">
      {preview && <p className="mb-4 rounded-xl bg-clay-50 px-4 py-3 text-sm text-clay-800 ring-1 ring-clay-200">Preview only: nothing is saved when you press Submit.</p>}
      <div className="mb-6">
        <div className="flex items-center justify-between gap-3 text-sm"><span className="font-semibold text-forest-800">Step {step + 1} of {total}</span><span className="truncate text-ink-mute">{section}</span></div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-sand-200" role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={step + 1} aria-label="Form progress"><div className="h-full rounded-full bg-gradient-to-r from-forest-700 to-clay-400 transition-all" style={{ width: `${((step + 1) / total) * 100}%` }} /></div>
        <p className="mt-2 text-xs text-ink-mute">Questions marked <span className="font-semibold text-red-700">*</span> are required. Everything else is optional, so share only what is relevant to you.</p>
      </div>

      <div className="card space-y-8 p-5 sm:p-8">
        {section && <h2 className="border-b border-sand-200 pb-4 text-xl text-forest-800 sm:text-2xl">{section}</h2>}
        {!last && steps[step].map((q) => (
          <fieldset key={q.key} aria-describedby={errors[q.key] ? `${q.key}-err` : undefined}>
            <legend className="label !mb-1">{q.label}{q.required && <span className="ml-1 text-red-700" aria-label="required">*</span>}</legend>
            {q.description && <p className="hint !mt-0 mb-2">{q.description}</p>}
            <Controller control={control} name={q.key} render={({ field }) => <QuestionInput q={q} value={field.value} onChange={(v) => { field.onChange(v); }} onBlur={field.onBlur} />} />
            <p id={`${q.key}-err`} className="err min-h-5" aria-live="polite">{errors[q.key] ? String(errors[q.key]?.message) : ""}</p>
          </fieldset>
        ))}

        {last && (
          <div className="space-y-5">
            <div className="rounded-xl bg-sand-100 p-4 text-sm leading-6 text-ink-soft">
              <p>I confirm that the information provided above is accurate to the best of my knowledge.</p>
              <p className="mt-2">I understand that my personal information will be sent to Arlanda Tours and Travel and used to look after guests and improve its safari experience.</p>
            </div>
            <p className="text-sm text-ink-soft"><span className="font-semibold text-ink">Guest name:</span> {fullName || <span className="text-ink-mute">(add your full name in Section 1)</span>} · <span className="font-semibold text-ink">Date:</span> {new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</p>
            <div className="absolute -left-[9999px]" aria-hidden><label>Leave this empty<input tabIndex={-1} autoComplete="off" {...register("__hp")} /></label></div>
            <div>
              <label className="flex items-start gap-3 text-sm text-ink-soft"><input type="checkbox" className="mt-1 h-4 w-4 accent-forest-700" {...register("__consent")} /> <span>I confirm the statement above and agree that Arlanda Tours and Travel may store my personal information to review it and follow up with me if needed. <Link href="/privacy" className="underline" target="_blank">Privacy notice</Link></span></label>
              <p className="err min-h-5" aria-live="polite">{errors.__consent ? String(errors.__consent.message) : ""}</p>
            </div>
          </div>
        )}
      </div>

      {serverError && <p className="mt-4 flex items-start gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">{serverError}</p>}

      <div className="mt-6 flex items-center justify-between gap-3">
        <button type="button" onClick={() => go(step - 1)} disabled={step === 0 || busy} className="btn-outline">Back</button>
        {last ? (
          <button type="submit" disabled={busy || preview} className="btn-primary">{busy ? "Sending…" : "Submit information"}</button>
        ) : (
          <button type="submit" className="btn-primary">Next</button>
        )}
      </div>
    </form>
  );
}

function QuestionInput({ q, value, onChange, onBlur }: { q: QDef; value: unknown; onChange: (v: unknown) => void; onBlur: () => void }) {
  switch (q.type) {
    case "star_rating": {
      const labels = q.config.scaleLabels?.length === 5 ? q.config.scaleLabels : DEFAULT_STAR_LABELS;
      const n = Number(value) || 0;
      return (
        <div>
          <div role="radiogroup" aria-label={q.label} className="flex gap-1" onBlur={onBlur}>
            {[1, 2, 3, 4, 5].map((i) => (
              <button key={i} type="button" role="radio" aria-checked={n === i} aria-label={`${i} of 5, ${labels[i - 1]}`} onClick={() => onChange(n === i && !q.required ? undefined : i)}
                className={cn("h-11 w-11 rounded-md border text-base font-semibold transition", i <= n ? "border-clay-500 bg-clay-400 text-forest-900" : "border-sand-300 bg-white text-ink-soft hover:border-clay-400")}>{i}</button>
            ))}
          </div>
          <p className="mt-1 h-5 text-sm text-ink-mute" aria-live="polite">{n ? labels[n - 1] : "Select a rating from 1 to 5"}</p>
        </div>
      );
    }
    case "numeric_rating": {
      const min = q.config.min ?? 1, max = q.config.max ?? 10;
      const pts = Array.from({ length: max - min + 1 }, (_, i) => min + i);
      const labelled = q.config.scaleLabels?.length === pts.length;
      return (
        <div onBlur={onBlur}>
          <div role="radiogroup" aria-label={q.label} className="flex flex-wrap gap-2">
            {pts.map((p, idx) => <button key={p} type="button" role="radio" aria-checked={value === p} onClick={() => onChange(!q.required && value === p ? undefined : p)} className={cn("h-11 min-w-11 rounded-xl border px-4 text-sm font-semibold transition", value === p ? "border-forest-700 bg-forest-700 text-white" : "border-sand-300 bg-white hover:bg-forest-50")}>{labelled ? q.config.scaleLabels![idx] : p}</button>)}
          </div>
          {(q.config.minLabel || q.config.maxLabel) && <div className="mt-1.5 flex justify-between text-xs text-ink-mute"><span>{q.config.minLabel}</span><span>{q.config.maxLabel}</span></div>}
        </div>
      );
    }
    case "single_choice":
    case "yes_no": {
      const opts = q.type === "yes_no" ? [{ value: "yes", label: "Yes" }, { value: "no", label: "No" }] : q.config.options ?? [];
      return (
        <div role="radiogroup" aria-label={q.label} className={cn("grid gap-2", q.type === "yes_no" ? "grid-cols-2 sm:max-w-xs" : "")} onBlur={onBlur}>
          {opts.map((o) => <button key={o.value} type="button" role="radio" aria-checked={value === o.value} onClick={() => onChange(o.value)} className={cn("flex min-h-11 items-center gap-3 rounded-xl border px-4 py-2.5 text-left text-sm transition", value === o.value ? "border-forest-700 bg-forest-50 font-medium text-forest-900" : "border-sand-300 bg-white hover:bg-sand-50")}><span className={cn("h-4 w-4 shrink-0 rounded-full border-2", value === o.value ? "border-forest-700 bg-forest-700 ring-2 ring-inset ring-white" : "border-sand-300")} />{o.label}</button>)}
        </div>
      );
    }
    case "multiple_choice": {
      const cur = Array.isArray(value) ? (value as string[]) : [];
      return (
        <div role="group" aria-label={q.label} className="grid gap-2" onBlur={onBlur}>
          {(q.config.options ?? []).map((o) => {
            const on = cur.includes(o.value);
            return <button key={o.value} type="button" role="checkbox" aria-checked={on} onClick={() => onChange(on ? cur.filter((x) => x !== o.value) : [...cur, o.value])} className={cn("flex min-h-11 items-center gap-3 rounded-xl border px-4 py-2.5 text-left text-sm transition", on ? "border-forest-700 bg-forest-50 font-medium text-forest-900" : "border-sand-300 bg-white hover:bg-sand-50")}><span className={cn("flex h-4 w-4 shrink-0 items-center justify-center rounded border-2 text-[10px] text-white", on ? "border-forest-700 bg-forest-700" : "border-sand-300")}></span>{o.label}</button>;
          })}
        </div>
      );
    }
    case "long_text": return <textarea rows={4} maxLength={2000} className="field" aria-label={q.label} value={(value as string) ?? ""} onChange={(e) => onChange(e.target.value)} onBlur={onBlur} />;
    case "short_text": return <input type="text" maxLength={200} className="field" aria-label={q.label} value={(value as string) ?? ""} onChange={(e) => onChange(e.target.value)} onBlur={onBlur} />;
    case "date": return <input type="date" className="field sm:max-w-xs" aria-label={q.label} value={(value as string) ?? ""} onChange={(e) => onChange(e.target.value)} onBlur={onBlur} />;
  }
}      if (res.status === 422 && data.fields) {
        for (const [k, m] of Object.entries(data.fields as Record<string, string>)) setError(k, { message: m });
        const firstBad = steps.findIndex((p) => p.some((q) => (data.fields as Record<string, string>)[q.key]));
        if (firstBad >= 0) go(firstBad);
        setServerError(data.error);
      } else setServerError(data.error || "Something went wrong. Please try again.");
    } catch { setServerError("We could not reach the server. Please check your connection and try again."); }
    finally { setBusy(false); }
  }

  if (done !== null) {
    return (
      <div className="card p-8 text-center sm:p-10" role="status">
        <span aria-hidden className="mx-auto block h-px w-12 bg-clay-400" />
        <h2 className="mt-5 text-2xl">Thank you for sharing your information!</h2>
        <p className="mx-auto mt-3 max-w-md text-ink-soft">Your personal information has been sent to the Arlanda Tours and Travel team. Your comfort, safety and happiness are important to us, and we hope to welcome you back soon.</p>
        {done && done !== "ARL-000000" && <p className="mt-5 text-sm text-ink-mute">Your reference: <span className="font-mono font-semibold text-ink">{done}</span></p>}
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-primary">Back to home</Link>
          <a className="btn-outline" href={CONTACT.facebook} target="_blank" rel="noopener noreferrer">Follow us on Facebook</a>
        </div>
        <p className="mt-6 text-sm italic text-clay-700">Excitement Guaranteed!</p>
      </div>
    );
  }

  const section = !last ? steps[step][0]?.config.section : "Section 10: Guest confirmation";
  const fullName = String(watch("g_full_name") ?? "").trim();
  return (
    <form noValidate onSubmit={(e) => { e.preventDefault(); if (last) submit(); else next(); }} aria-label="Safari guest personal information form">
      {preview && <p className="mb-4 rounded-xl bg-clay-50 px-4 py-3 text-sm text-clay-800 ring-1 ring-clay-200">Preview only: nothing is saved when you press Submit.</p>}
      <div className="mb-6">
        <div className="flex items-center justify-between gap-3 text-sm"><span className="font-semibold text-forest-800">Step {step + 1} of {total}</span><span className="truncate text-ink-mute">{section}</span></div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-sand-200" role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={step + 1} aria-label="Form progress"><div className="h-full rounded-full bg-gradient-to-r from-forest-700 to-clay-400 transition-all" style={{ width: `${((step + 1) / total) * 100}%` }} /></div>
        <p className="mt-2 text-xs text-ink-mute">Questions marked <span className="font-semibold text-red-700">*</span> are required. Everything else is optional, so share only what is relevant to you.</p>
      </div>

      <div className="card space-y-8 p-5 sm:p-8">
        {section && <h2 className="border-b border-sand-200 pb-4 text-xl text-forest-800 sm:text-2xl">{section}</h2>}
        {!last && steps[step].map((q) => (
          <fieldset key={q.key} aria-describedby={errors[q.key] ? `${q.key}-err` : undefined}>
            <legend className="label !mb-1">{q.label}{q.required && <span className="ml-1 text-red-700" aria-label="required">*</span>}</legend>
            {q.description && <p className="hint !mt-0 mb-2">{q.description}</p>}
            <Controller control={control} name={q.key} render={({ field }) => <QuestionInput q={q} value={field.value} onChange={(v) => { field.onChange(v); }} onBlur={field.onBlur} />} />
            <p id={`${q.key}-err`} className="err min-h-5" aria-live="polite">{errors[q.key] ? String(errors[q.key]?.message) : ""}</p>
          </fieldset>
        ))}

        {last && (
          <div className="space-y-5">
            <div className="rounded-xl bg-sand-100 p-4 text-sm leading-6 text-ink-soft">
              <p>I confirm that the information provided above is accurate to the best of my knowledge.</p>
              <p className="mt-2">I understand that my personal information will be sent to Arlanda Tours and Travel and used to look after guests and improve its safari experience.</p>
            </div>
            <p className="text-sm text-ink-soft"><span className="font-semibold text-ink">Guest name:</span> {fullName || <span className="text-ink-mute">(add your full name in Section 1)</span>} · <span className="font-semibold text-ink">Date:</span> {new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</p>
            <div className="absolute -left-[9999px]" aria-hidden><label>Leave this empty<input tabIndex={-1} autoComplete="off" {...register("__hp")} /></label></div>
            <div>
              <label className="flex items-start gap-3 text-sm text-ink-soft"><input type="checkbox" className="mt-1 h-4 w-4 accent-forest-700" {...register("__consent")} /> <span>I confirm the statement above and agree that Arlanda Tours and Travel may store my personal information to review it and follow up with me if needed. <Link href="/privacy" className="underline" target="_blank">Privacy notice</Link></span></label>
              <p className="err min-h-5" aria-live="polite">{errors.__consent ? String(errors.__consent.message) : ""}</p>
            </div>
          </div>
        )}
      </div>

      {serverError && <p className="mt-4 flex items-start gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">{serverError}</p>}

      <div className="mt-6 flex items-center justify-between gap-3">
        <button type="button" onClick={() => go(step - 1)} disabled={step === 0 || busy} className="btn-outline">Back</button>
        {last ? (
          <button type="submit" disabled={busy || preview} className="btn-primary">{busy ? "Sending…" : "Submit information"}</button>
        ) : (
          <button type="submit" className="btn-primary">Next</button>
        )}
      </div>
    </form>
  );
}

function QuestionInput({ q, value, onChange, onBlur }: { q: QDef; value: unknown; onChange: (v: unknown) => void; onBlur: () => void }) {
  switch (q.type) {
    case "star_rating": {
      const labels = q.config.scaleLabels?.length === 5 ? q.config.scaleLabels : DEFAULT_STAR_LABELS;
      const n = Number(value) || 0;
      return (
        <div>
          <div role="radiogroup" aria-label={q.label} className="flex gap-1" onBlur={onBlur}>
            {[1, 2, 3, 4, 5].map((i) => (
              <button key={i} type="button" role="radio" aria-checked={n === i} aria-label={`${i} of 5, ${labels[i - 1]}`} onClick={() => onChange(n === i && !q.required ? undefined : i)}
                className={cn("h-11 w-11 rounded-md border text-base font-semibold transition", i <= n ? "border-clay-500 bg-clay-400 text-forest-900" : "border-sand-300 bg-white text-ink-soft hover:border-clay-400")}>{i}</button>
            ))}
          </div>
          <p className="mt-1 h-5 text-sm text-ink-mute" aria-live="polite">{n ? labels[n - 1] : "Select a rating from 1 to 5"}</p>
        </div>
      );
    }
    case "numeric_rating": {
      const min = q.config.min ?? 1, max = q.config.max ?? 10;
      const pts = Array.from({ length: max - min + 1 }, (_, i) => min + i);
      const labelled = q.config.scaleLabels?.length === pts.length;
      return (
        <div onBlur={onBlur}>
          <div role="radiogroup" aria-label={q.label} className="flex flex-wrap gap-2">
            {pts.map((p, idx) => <button key={p} type="button" role="radio" aria-checked={value === p} onClick={() => onChange(!q.required && value === p ? undefined : p)} className={cn("h-11 min-w-11 rounded-xl border px-4 text-sm font-semibold transition", value === p ? "border-forest-700 bg-forest-700 text-white" : "border-sand-300 bg-white hover:bg-forest-50")}>{labelled ? q.config.scaleLabels![idx] : p}</button>)}
          </div>
          {(q.config.minLabel || q.config.maxLabel) && <div className="mt-1.5 flex justify-between text-xs text-ink-mute"><span>{q.config.minLabel}</span><span>{q.config.maxLabel}</span></div>}
        </div>
      );
    }
    case "single_choice":
    case "yes_no": {
      const opts = q.type === "yes_no" ? [{ value: "yes", label: "Yes" }, { value: "no", label: "No" }] : q.config.options ?? [];
      return (
        <div role="radiogroup" aria-label={q.label} className={cn("grid gap-2", q.type === "yes_no" ? "grid-cols-2 sm:max-w-xs" : "")} onBlur={onBlur}>
          {opts.map((o) => <button key={o.value} type="button" role="radio" aria-checked={value === o.value} onClick={() => onChange(o.value)} className={cn("flex min-h-11 items-center gap-3 rounded-xl border px-4 py-2.5 text-left text-sm transition", value === o.value ? "border-forest-700 bg-forest-50 font-medium text-forest-900" : "border-sand-300 bg-white hover:bg-sand-50")}><span className={cn("h-4 w-4 shrink-0 rounded-full border-2", value === o.value ? "border-forest-700 bg-forest-700 ring-2 ring-inset ring-white" : "border-sand-300")} />{o.label}</button>)}
        </div>
      );
    }
    case "multiple_choice": {
      const cur = Array.isArray(value) ? (value as string[]) : [];
      return (
        <div role="group" aria-label={q.label} className="grid gap-2" onBlur={onBlur}>
          {(q.config.options ?? []).map((o) => {
            const on = cur.includes(o.value);
            return <button key={o.value} type="button" role="checkbox" aria-checked={on} onClick={() => onChange(on ? cur.filter((x) => x !== o.value) : [...cur, o.value])} className={cn("flex min-h-11 items-center gap-3 rounded-xl border px-4 py-2.5 text-left text-sm transition", on ? "border-forest-700 bg-forest-50 font-medium text-forest-900" : "border-sand-300 bg-white hover:bg-sand-50")}><span className={cn("flex h-4 w-4 shrink-0 items-center justify-center rounded border-2 text-[10px] text-white", on ? "border-forest-700 bg-forest-700" : "border-sand-300")}></span>{o.label}</button>;
          })}
        </div>
      );
    }
    case "long_text": return <textarea rows={4} maxLength={2000} className="field" aria-label={q.label} value={(value as string) ?? ""} onChange={(e) => onChange(e.target.value)} onBlur={onBlur} />;
    case "short_text": return <input type="text" maxLength={200} className="field" aria-label={q.label} value={(value as string) ?? ""} onChange={(e) => onChange(e.target.value)} onBlur={onBlur} />;
    case "date": return <input type="date" className="field sm:max-w-xs" aria-label={q.label} value={(value as string) ?? ""} onChange={(e) => onChange(e.target.value)} onBlur={onBlur} />;
  }
}      if (res.status === 422 && data.fields) {
        for (const [k, m] of Object.entries(data.fields as Record<string, string>)) setError(k, { message: m });
        const firstBad = steps.findIndex((p) => p.some((q) => (data.fields as Record<string, string>)[q.key]));
        if (firstBad >= 0) go(firstBad);
        setServerError(data.error);
      } else setServerError(data.error || "Something went wrong. Please try again.");
    } catch { setServerError("We could not reach the server. Please check your connection and try again."); }
    finally { setBusy(false); }
  }

  if (done !== null) {
    return (
      <div className="card p-8 text-center sm:p-10" role="status">
        <span aria-hidden className="mx-auto block h-px w-12 bg-clay-400" />
        <h2 className="mt-5 text-2xl">Thank you for sharing your information!</h2>
        <p className="mx-auto mt-3 max-w-md text-ink-soft">Your personal information has been sent to the Arlanda Tours and Travel team. Your comfort, safety and happiness are important to us, and we hope to welcome you back soon.</p>
        {done && done !== "ARL-000000" && <p className="mt-5 text-sm text-ink-mute">Your reference: <span className="font-mono font-semibold text-ink">{done}</span></p>}
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-primary">Back to home</Link>
          <a className="btn-outline" href={CONTACT.facebook} target="_blank" rel="noopener noreferrer">Follow us on Facebook</a>
        </div>
        <p className="mt-6 text-sm italic text-clay-700">Excitement Guaranteed!</p>
      </div>
    );
  }

  const section = !last ? steps[step][0]?.config.section : "Section 10: Guest confirmation";
  const fullName = String(watch("g_full_name") ?? "").trim();
  return (
    <form noValidate onSubmit={(e) => { e.preventDefault(); if (last) submit(); else next(); }} aria-label="Safari guest personal information form">
      {preview && <p className="mb-4 rounded-xl bg-clay-50 px-4 py-3 text-sm text-clay-800 ring-1 ring-clay-200">Preview only: nothing is saved when you press Submit.</p>}
      <div className="mb-6">
        <div className="flex items-center justify-between gap-3 text-sm"><span className="font-semibold text-forest-800">Step {step + 1} of {total}</span><span className="truncate text-ink-mute">{section}</span></div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-sand-200" role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={step + 1} aria-label="Form progress"><div className="h-full rounded-full bg-gradient-to-r from-forest-700 to-clay-400 transition-all" style={{ width: `${((step + 1) / total) * 100}%` }} /></div>
        <p className="mt-2 text-xs text-ink-mute">Questions marked <span className="font-semibold text-red-700">*</span> are required. Everything else is optional, so share only what is relevant to you.</p>
      </div>

      <div className="card space-y-8 p-5 sm:p-8">
        {section && <h2 className="border-b border-sand-200 pb-4 text-xl text-forest-800 sm:text-2xl">{section}</h2>}
        {!last && steps[step].map((q) => (
          <fieldset key={q.key} aria-describedby={errors[q.key] ? `${q.key}-err` : undefined}>
            <legend className="label !mb-1">{q.label}{q.required && <span className="ml-1 text-red-700" aria-label="required">*</span>}</legend>
            {q.description && <p className="hint !mt-0 mb-2">{q.description}</p>}
            <Controller control={control} name={q.key} render={({ field }) => <QuestionInput q={q} value={field.value} onChange={(v) => { field.onChange(v); }} onBlur={field.onBlur} />} />
            <p id={`${q.key}-err`} className="err min-h-5" aria-live="polite">{errors[q.key] ? String(errors[q.key]?.message) : ""}</p>
          </fieldset>
        ))}

        {last && (
          <div className="space-y-5">
            <div className="rounded-xl bg-sand-100 p-4 text-sm leading-6 text-ink-soft">
              <p>I confirm that the information provided above is accurate to the best of my knowledge.</p>
              <p className="mt-2">I understand that my personal information will be sent to Arlanda Tours and Travel and used to look after guests and improve its safari experience.</p>
            </div>
            <p className="text-sm text-ink-soft"><span className="font-semibold text-ink">Guest name:</span> {fullName || <span className="text-ink-mute">(add your full name in Section 1)</span>} · <span className="font-semibold text-ink">Date:</span> {new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</p>
            <div className="absolute -left-[9999px]" aria-hidden><label>Leave this empty<input tabIndex={-1} autoComplete="off" {...register("__hp")} /></label></div>
            <div>
              <label className="flex items-start gap-3 text-sm text-ink-soft"><input type="checkbox" className="mt-1 h-4 w-4 accent-forest-700" {...register("__consent")} /> <span>I confirm the statement above and agree that Arlanda Tours and Travel may store my personal information to review it and follow up with me if needed. <Link href="/privacy" className="underline" target="_blank">Privacy notice</Link></span></label>
              <p className="err min-h-5" aria-live="polite">{errors.__consent ? String(errors.__consent.message) : ""}</p>
            </div>
          </div>
        )}
      </div>

      {serverError && <p className="mt-4 flex items-start gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">{serverError}</p>}

      <div className="mt-6 flex items-center justify-between gap-3">
        <button type="button" onClick={() => go(step - 1)} disabled={step === 0 || busy} className="btn-outline">Back</button>
        {last ? (
          <button type="submit" disabled={busy || preview} className="btn-primary">{busy ? "Sending…" : "Submit information"}</button>
        ) : (
          <button type="submit" className="btn-primary">Next</button>
        )}
      </div>
    </form>
  );
}

function QuestionInput({ q, value, onChange, onBlur }: { q: QDef; value: unknown; onChange: (v: unknown) => void; onBlur: () => void }) {
  switch (q.type) {
    case "star_rating": {
      const labels = q.config.scaleLabels?.length === 5 ? q.config.scaleLabels : DEFAULT_STAR_LABELS;
      const n = Number(value) || 0;
      return (
        <div>
          <div role="radiogroup" aria-label={q.label} className="flex gap-1" onBlur={onBlur}>
            {[1, 2, 3, 4, 5].map((i) => (
              <button key={i} type="button" role="radio" aria-checked={n === i} aria-label={`${i} of 5, ${labels[i - 1]}`} onClick={() => onChange(n === i && !q.required ? undefined : i)}
                className={cn("h-11 w-11 rounded-md border text-base font-semibold transition", i <= n ? "border-clay-500 bg-clay-400 text-forest-900" : "border-sand-300 bg-white text-ink-soft hover:border-clay-400")}>{i}</button>
            ))}
          </div>
          <p className="mt-1 h-5 text-sm text-ink-mute" aria-live="polite">{n ? labels[n - 1] : "Select a rating from 1 to 5"}</p>
        </div>
      );
    }
    case "numeric_rating": {
      const min = q.config.min ?? 1, max = q.config.max ?? 10;
      const pts = Array.from({ length: max - min + 1 }, (_, i) => min + i);
      const labelled = q.config.scaleLabels?.length === pts.length;
      return (
        <div onBlur={onBlur}>
          <div role="radiogroup" aria-label={q.label} className="flex flex-wrap gap-2">
            {pts.map((p, idx) => <button key={p} type="button" role="radio" aria-checked={value === p} onClick={() => onChange(!q.required && value === p ? undefined : p)} className={cn("h-11 min-w-11 rounded-xl border px-4 text-sm font-semibold transition", value === p ? "border-forest-700 bg-forest-700 text-white" : "border-sand-300 bg-white hover:bg-forest-50")}>{labelled ? q.config.scaleLabels![idx] : p}</button>)}
          </div>
          {(q.config.minLabel || q.config.maxLabel) && <div className="mt-1.5 flex justify-between text-xs text-ink-mute"><span>{q.config.minLabel}</span><span>{q.config.maxLabel}</span></div>}
        </div>
      );
    }
    case "single_choice":
    case "yes_no": {
      const opts = q.type === "yes_no" ? [{ value: "yes", label: "Yes" }, { value: "no", label: "No" }] : q.config.options ?? [];
      return (
        <div role="radiogroup" aria-label={q.label} className={cn("grid gap-2", q.type === "yes_no" ? "grid-cols-2 sm:max-w-xs" : "")} onBlur={onBlur}>
          {opts.map((o) => <button key={o.value} type="button" role="radio" aria-checked={value === o.value} onClick={() => onChange(o.value)} className={cn("flex min-h-11 items-center gap-3 rounded-xl border px-4 py-2.5 text-left text-sm transition", value === o.value ? "border-forest-700 bg-forest-50 font-medium text-forest-900" : "border-sand-300 bg-white hover:bg-sand-50")}><span className={cn("h-4 w-4 shrink-0 rounded-full border-2", value === o.value ? "border-forest-700 bg-forest-700 ring-2 ring-inset ring-white" : "border-sand-300")} />{o.label}</button>)}
        </div>
      );
    }
    case "multiple_choice": {
      const cur = Array.isArray(value) ? (value as string[]) : [];
      return (
        <div role="group" aria-label={q.label} className="grid gap-2" onBlur={onBlur}>
          {(q.config.options ?? []).map((o) => {
            const on = cur.includes(o.value);
            return <button key={o.value} type="button" role="checkbox" aria-checked={on} onClick={() => onChange(on ? cur.filter((x) => x !== o.value) : [...cur, o.value])} className={cn("flex min-h-11 items-center gap-3 rounded-xl border px-4 py-2.5 text-left text-sm transition", on ? "border-forest-700 bg-forest-50 font-medium text-forest-900" : "border-sand-300 bg-white hover:bg-sand-50")}><span className={cn("flex h-4 w-4 shrink-0 items-center justify-center rounded border-2 text-[10px] text-white", on ? "border-forest-700 bg-forest-700" : "border-sand-300")}></span>{o.label}</button>;
          })}
        </div>
      );
    }
    case "long_text": return <textarea rows={4} maxLength={2000} className="field" aria-label={q.label} value={(value as string) ?? ""} onChange={(e) => onChange(e.target.value)} onBlur={onBlur} />;
    case "short_text": return <input type="text" maxLength={200} className="field" aria-label={q.label} value={(value as string) ?? ""} onChange={(e) => onChange(e.target.value)} onBlur={onBlur} />;
    case "date": return <input type="date" className="field sm:max-w-xs" aria-label={q.label} value={(value as string) ?? ""} onChange={(e) => onChange(e.target.value)} onBlur={onBlur} />;
  }
}      if (res.status === 422 && data.fields) {
        for (const [k, m] of Object.entries(data.fields as Record<string, string>)) setError(k, { message: m });
        const firstBad = steps.findIndex((p) => p.some((q) => (data.fields as Record<string, string>)[q.key]));
        if (firstBad >= 0) go(firstBad);
        setServerError(data.error);
      } else setServerError(data.error || "Something went wrong. Please try again.");
    } catch { setServerError("We could not reach the server. Please check your connection and try again."); }
    finally { setBusy(false); }
  }

  if (done !== null) {
    return (
      <div className="card p-8 text-center sm:p-10" role="status">
        <span aria-hidden className="mx-auto block h-px w-12 bg-clay-400" />
        <h2 className="mt-5 text-2xl">Thank you for your feedback!</h2>
        <p className="mx-auto mt-3 max-w-md text-ink-soft">Your feedback has been sent to the Arlanda Tours and Travel team. Your comfort, safety and happiness are important to us, and we hope to welcome you back soon.</p>
        {done && done !== "ARL-000000" && <p className="mt-5 text-sm text-ink-mute">Your reference: <span className="font-mono font-semibold text-ink">{done}</span></p>}
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-primary">Back to home</Link>
          <a className="btn-outline" href={CONTACT.facebook} target="_blank" rel="noopener noreferrer">Follow us on Facebook</a>
        </div>
        <p className="mt-6 text-sm italic text-clay-700">Excitement Guaranteed!</p>
      </div>
    );
  }

  const section = !last ? steps[step][0]?.config.section : "Section 10: Guest confirmation";
  const fullName = String(watch("g_full_name") ?? "").trim();
  return (
    <form noValidate onSubmit={(e) => { e.preventDefault(); if (last) submit(); else next(); }} aria-label="Safari guest feedback form">
      {preview && <p className="mb-4 rounded-xl bg-clay-50 px-4 py-3 text-sm text-clay-800 ring-1 ring-clay-200">Preview only: nothing is saved when you press Submit.</p>}
      <div className="mb-6">
        <div className="flex items-center justify-between gap-3 text-sm"><span className="font-semibold text-forest-800">Step {step + 1} of {total}</span><span className="truncate text-ink-mute">{section}</span></div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-sand-200" role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={step + 1} aria-label="Form progress"><div className="h-full rounded-full bg-gradient-to-r from-forest-700 to-clay-400 transition-all" style={{ width: `${((step + 1) / total) * 100}%` }} /></div>
        <p className="mt-2 text-xs text-ink-mute">Questions marked <span className="font-semibold text-red-700">*</span> are required. Everything else is optional, so share only what is relevant to you.</p>
      </div>

      <div className="card space-y-8 p-5 sm:p-8">
        {section && <h2 className="border-b border-sand-200 pb-4 text-xl text-forest-800 sm:text-2xl">{section}</h2>}
        {!last && steps[step].map((q) => (
          <fieldset key={q.key} aria-describedby={errors[q.key] ? `${q.key}-err` : undefined}>
            <legend className="label !mb-1">{q.label}{q.required && <span className="ml-1 text-red-700" aria-label="required">*</span>}</legend>
            {q.description && <p className="hint !mt-0 mb-2">{q.description}</p>}
            <Controller control={control} name={q.key} render={({ field }) => <QuestionInput q={q} value={field.value} onChange={(v) => { field.onChange(v); }} onBlur={field.onBlur} />} />
            <p id={`${q.key}-err`} className="err min-h-5" aria-live="polite">{errors[q.key] ? String(errors[q.key]?.message) : ""}</p>
          </fieldset>
        ))}

        {last && (
          <div className="space-y-5">
            <div className="rounded-xl bg-sand-100 p-4 text-sm leading-6 text-ink-soft">
              <p>I confirm that the information provided above is accurate to the best of my knowledge.</p>
              <p className="mt-2">I understand that my feedback will be sent to Arlanda Tours and Travel and used to look after guests and improve its safari experience.</p>
            </div>
            <p className="text-sm text-ink-soft"><span className="font-semibold text-ink">Guest name:</span> {fullName || <span className="text-ink-mute">(add your full name in Section 1)</span>} · <span className="font-semibold text-ink">Date:</span> {new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</p>
            <div className="absolute -left-[9999px]" aria-hidden><label>Leave this empty<input tabIndex={-1} autoComplete="off" {...register("__hp")} /></label></div>
            <div>
              <label className="flex items-start gap-3 text-sm text-ink-soft"><input type="checkbox" className="mt-1 h-4 w-4 accent-forest-700" {...register("__consent")} /> <span>I confirm the statement above and agree that Arlanda Tours and Travel may store my details and feedback to review it and follow up with me if needed. <Link href="/privacy" className="underline" target="_blank">Privacy notice</Link></span></label>
              <p className="err min-h-5" aria-live="polite">{errors.__consent ? String(errors.__consent.message) : ""}</p>
            </div>
          </div>
        )}
      </div>

      {serverError && <p className="mt-4 flex items-start gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">{serverError}</p>}

      <div className="mt-6 flex items-center justify-between gap-3">
        <button type="button" onClick={() => go(step - 1)} disabled={step === 0 || busy} className="btn-outline">Back</button>
        {last ? (
          <button type="submit" disabled={busy || preview} className="btn-primary">{busy ? "Sending…" : "Send feedback"}</button>
        ) : (
          <button type="submit" className="btn-primary">Next</button>
        )}
      </div>
    </form>
  );
}

function QuestionInput({ q, value, onChange, onBlur }: { q: QDef; value: unknown; onChange: (v: unknown) => void; onBlur: () => void }) {
  switch (q.type) {
    case "star_rating": {
      const labels = q.config.scaleLabels?.length === 5 ? q.config.scaleLabels : DEFAULT_STAR_LABELS;
      const n = Number(value) || 0;
      return (
        <div>
          <div role="radiogroup" aria-label={q.label} className="flex gap-1" onBlur={onBlur}>
            {[1, 2, 3, 4, 5].map((i) => (
              <button key={i} type="button" role="radio" aria-checked={n === i} aria-label={`${i} of 5, ${labels[i - 1]}`} onClick={() => onChange(n === i && !q.required ? undefined : i)}
                className={cn("h-11 w-11 rounded-md border text-base font-semibold transition", i <= n ? "border-clay-500 bg-clay-400 text-forest-900" : "border-sand-300 bg-white text-ink-soft hover:border-clay-400")}>{i}</button>
            ))}
          </div>
          <p className="mt-1 h-5 text-sm text-ink-mute" aria-live="polite">{n ? labels[n - 1] : "Select a rating from 1 to 5"}</p>
        </div>
      );
    }
    case "numeric_rating": {
      const min = q.config.min ?? 1, max = q.config.max ?? 10;
      const pts = Array.from({ length: max - min + 1 }, (_, i) => min + i);
      const labelled = q.config.scaleLabels?.length === pts.length;
      return (
        <div onBlur={onBlur}>
          <div role="radiogroup" aria-label={q.label} className="flex flex-wrap gap-2">
            {pts.map((p, idx) => <button key={p} type="button" role="radio" aria-checked={value === p} onClick={() => onChange(!q.required && value === p ? undefined : p)} className={cn("h-11 min-w-11 rounded-xl border px-4 text-sm font-semibold transition", value === p ? "border-forest-700 bg-forest-700 text-white" : "border-sand-300 bg-white hover:bg-forest-50")}>{labelled ? q.config.scaleLabels![idx] : p}</button>)}
          </div>
          {(q.config.minLabel || q.config.maxLabel) && <div className="mt-1.5 flex justify-between text-xs text-ink-mute"><span>{q.config.minLabel}</span><span>{q.config.maxLabel}</span></div>}
        </div>
      );
    }
    case "single_choice":
    case "yes_no": {
      const opts = q.type === "yes_no" ? [{ value: "yes", label: "Yes" }, { value: "no", label: "No" }] : q.config.options ?? [];
      return (
        <div role="radiogroup" aria-label={q.label} className={cn("grid gap-2", q.type === "yes_no" ? "grid-cols-2 sm:max-w-xs" : "")} onBlur={onBlur}>
          {opts.map((o) => <button key={o.value} type="button" role="radio" aria-checked={value === o.value} onClick={() => onChange(o.value)} className={cn("flex min-h-11 items-center gap-3 rounded-xl border px-4 py-2.5 text-left text-sm transition", value === o.value ? "border-forest-700 bg-forest-50 font-medium text-forest-900" : "border-sand-300 bg-white hover:bg-sand-50")}><span className={cn("h-4 w-4 shrink-0 rounded-full border-2", value === o.value ? "border-forest-700 bg-forest-700 ring-2 ring-inset ring-white" : "border-sand-300")} />{o.label}</button>)}
        </div>
      );
    }
    case "multiple_choice": {
      const cur = Array.isArray(value) ? (value as string[]) : [];
      return (
        <div role="group" aria-label={q.label} className="grid gap-2" onBlur={onBlur}>
          {(q.config.options ?? []).map((o) => {
            const on = cur.includes(o.value);
            return <button key={o.value} type="button" role="checkbox" aria-checked={on} onClick={() => onChange(on ? cur.filter((x) => x !== o.value) : [...cur, o.value])} className={cn("flex min-h-11 items-center gap-3 rounded-xl border px-4 py-2.5 text-left text-sm transition", on ? "border-forest-700 bg-forest-50 font-medium text-forest-900" : "border-sand-300 bg-white hover:bg-sand-50")}><span className={cn("flex h-4 w-4 shrink-0 items-center justify-center rounded border-2 text-[10px] text-white", on ? "border-forest-700 bg-forest-700" : "border-sand-300")}></span>{o.label}</button>;
          })}
        </div>
      );
    }
    case "long_text": return <textarea rows={4} maxLength={2000} className="field" aria-label={q.label} value={(value as string) ?? ""} onChange={(e) => onChange(e.target.value)} onBlur={onBlur} />;
    case "short_text": return <input type="text" maxLength={200} className="field" aria-label={q.label} value={(value as string) ?? ""} onChange={(e) => onChange(e.target.value)} onBlur={onBlur} />;
    case "date": return <input type="date" className="field sm:max-w-xs" aria-label={q.label} value={(value as string) ?? ""} onChange={(e) => onChange(e.target.value)} onBlur={onBlur} />;
  }
}
