"use client";

import { useState, type FormEvent } from "react";
import {
  BUDGET_RANGES,
  SOURCES,
  TIMELINES,
  validateLeadInput,
  type Lead,
  type LeadInput,
} from "@/types/lead";
import { sendLeadNotification } from "@/lib/email";

/**
 * Project Discovery lead capture form.
 *
 * Client component — manages controlled inputs, inline validation errors, a
 * conditional "Other" free-text field, submit/error states, and a success
 * confirmation view. On submit it POSTs to `/api/leads`, which validates
 * again server-side and inserts into Supabase (see app/api/leads/route.ts).
 */

type FormState = {
  company_name: string;
  contact_name: string;
  email: string;
  scope_of_work: string;
  budget_range: string;
  timeline: string;
  source: string;
  source_detail: string;
};

const EMPTY_FORM: FormState = {
  company_name: "",
  contact_name: "",
  email: "",
  scope_of_work: "",
  budget_range: "",
  timeline: "",
  source: "",
  source_detail: "",
};

type Status = "idle" | "submitting" | "success" | "error";

export default function LeadForm() {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState<string>("");

  /** Generic controlled-field updater; clears that field's error as you type. */
  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }

  /** Client-side validation (shared logic with the server — see types/lead.ts). */
  function validate(): boolean {
    const result = validateLeadInput(form);
    setErrors(result.errors);
    return result.valid;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerError("");

    if (!validate()) {
      // Focus the first invalid control for a11y/UX.
      const firstKey = Object.keys(errors)[0];
      if (firstKey) {
        document
          .querySelector<HTMLElement>(`[name="${firstKey}"]`)
          ?.focus();
      }
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          company_name: form.company_name.trim(),
          contact_name: form.contact_name.trim(),
          email: form.email.trim(),
          scope_of_work: form.scope_of_work.trim(),
          budget_range: form.budget_range,
          timeline: form.timeline,
          source: form.source,
          // Only send the note when it's relevant.
          source_detail:
            form.source === "Other" ? form.source_detail.trim() : null,
        } satisfies LeadInput),
      });

      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as {
          error?: string;
          errors?: Record<string, string>;
        } | null;
        if (data?.errors) setErrors(data.errors);
        throw new Error(
          data?.error ?? "Something went wrong submitting your request."
        );
      }

      // Fire the notification email from the browser. Web3Forms' free plan
      // only accepts client-side submissions, so this runs here rather than
      // server-side. It never blocks the confirmation — a notification
      // failure must not turn a successful submission into an error.
      const { lead } = (await res.json().catch(() => ({}))) as {
        lead?: Lead;
      };
      if (lead) {
        void sendLeadNotification(lead);
      }

      setStatus("success");
    } catch (err) {
      setStatus("error");
      setServerError(
        err instanceof Error
          ? err.message
          : "Something went wrong submitting your request."
      );
    }
  }

  /** Reset everything and show the form again. */
  function reset() {
    setForm(EMPTY_FORM);
    setErrors({});
    setServerError("");
    setStatus("idle");
  }

  /* ---------------- Success confirmation state ---------------- */
  if (status === "success") {
    return (
      <div className="card relative overflow-hidden p-8 sm:p-10">
        <div
          className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-accent-500/20 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative flex flex-col items-center text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full border border-accent-500/40 bg-accent-500/15 text-accent-300">
            <svg
              className="h-7 w-7"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m5 13 4 4L19 7" />
            </svg>
          </div>
          <h3 className="mt-5 text-2xl font-bold text-white">
            Request received
          </h3>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-400">
            Thank you — your Project Discovery request has been submitted. A
            member of the Innomarks Tech team will review it and get back to
            you within one business day.
          </p>
          <p className="mt-4 text-xs text-slate-500">
            A confirmation has also been sent to our marketing team. If
            it&apos;s urgent, call us on{" "}
            <a
              href="tel:+27685986184"
              className="text-accent-400 hover:text-accent-300"
            >
              068 598 6184
            </a>
            .
          </p>
          <button type="button" onClick={reset} className="btn-secondary mt-8">
            Submit another request
          </button>
        </div>
      </div>
    );
  }

  /* ---------------- Form ---------------- */
  const isSubmitting = status === "submitting";

  return (
    <form onSubmit={handleSubmit} noValidate className="card p-8 sm:p-10">
      <div className="grid gap-6 sm:grid-cols-2">
        {/* Company name */}
        <div>
          <label htmlFor="company_name" className="label">
            Company Name <span className="text-accent-400">*</span>
          </label>
          <input
            id="company_name"
            name="company_name"
            type="text"
            autoComplete="organization"
            className={`input ${errors.company_name ? "input-error" : ""}`}
            placeholder="Acme Retail (Pty) Ltd"
            value={form.company_name}
            onChange={(e) => update("company_name", e.target.value)}
            aria-invalid={Boolean(errors.company_name)}
            aria-describedby={errors.company_name ? "company_name-error" : undefined}
            disabled={isSubmitting}
          />
          {errors.company_name && (
            <p id="company_name-error" className="error-text">
              {errors.company_name}
            </p>
          )}
        </div>

        {/* Contact name */}
        <div>
          <label htmlFor="contact_name" className="label">
            Contact Name <span className="text-accent-400">*</span>
          </label>
          <input
            id="contact_name"
            name="contact_name"
            type="text"
            autoComplete="name"
            className={`input ${errors.contact_name ? "input-error" : ""}`}
            placeholder="Jane Nkosi"
            value={form.contact_name}
            onChange={(e) => update("contact_name", e.target.value)}
            aria-invalid={Boolean(errors.contact_name)}
            aria-describedby={errors.contact_name ? "contact_name-error" : undefined}
            disabled={isSubmitting}
          />
          {errors.contact_name && (
            <p id="contact_name-error" className="error-text">
              {errors.contact_name}
            </p>
          )}
        </div>

        {/* Email */}
        <div className="sm:col-span-2">
          <label htmlFor="email" className="label">
            Email Address <span className="text-accent-400">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            className={`input ${errors.email ? "input-error" : ""}`}
            placeholder="jane@acme.co.za"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            disabled={isSubmitting}
          />
          {errors.email && (
            <p id="email-error" className="error-text">
              {errors.email}
            </p>
          )}
        </div>

        {/* Scope of work */}
        <div className="sm:col-span-2">
          <label htmlFor="scope_of_work" className="label">
            Scope of Work <span className="text-accent-400">*</span>
          </label>
          <textarea
            id="scope_of_work"
            name="scope_of_work"
            rows={5}
            className={`input resize-y ${errors.scope_of_work ? "input-error" : ""}`}
            placeholder="Tell us about your project — goals, current systems or pain points, and what success looks like."
            value={form.scope_of_work}
            onChange={(e) => update("scope_of_work", e.target.value)}
            aria-invalid={Boolean(errors.scope_of_work)}
            aria-describedby={errors.scope_of_work ? "scope_of_work-error" : undefined}
            disabled={isSubmitting}
          />
          <div className="mt-1.5 flex items-center justify-between">
            {errors.scope_of_work ? (
              <p id="scope_of_work-error" className="error-text">
                {errors.scope_of_work}
              </p>
            ) : (
              <span />
            )}
            <span className="ml-auto text-xs text-slate-500">
              {form.scope_of_work.length}/2000
            </span>
          </div>
        </div>

        {/* Budget range */}
        <div>
          <label htmlFor="budget_range" className="label">
            Estimated Budget Range <span className="text-accent-400">*</span>
          </label>
          <select
            id="budget_range"
            name="budget_range"
            className={`input ${errors.budget_range ? "input-error" : ""}`}
            value={form.budget_range}
            onChange={(e) => update("budget_range", e.target.value)}
            aria-invalid={Boolean(errors.budget_range)}
            aria-describedby={errors.budget_range ? "budget_range-error" : undefined}
            disabled={isSubmitting}
          >
            <option value="" disabled>
              Select a range…
            </option>
            {BUDGET_RANGES.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
          {errors.budget_range && (
            <p id="budget_range-error" className="error-text">
              {errors.budget_range}
            </p>
          )}
        </div>

        {/* Timeline */}
        <div>
          <label htmlFor="timeline" className="label">
            Project Timeline <span className="text-accent-400">*</span>
          </label>
          <select
            id="timeline"
            name="timeline"
            className={`input ${errors.timeline ? "input-error" : ""}`}
            value={form.timeline}
            onChange={(e) => update("timeline", e.target.value)}
            aria-invalid={Boolean(errors.timeline)}
            aria-describedby={errors.timeline ? "timeline-error" : undefined}
            disabled={isSubmitting}
          >
            <option value="" disabled>
              Select a timeline…
            </option>
            {TIMELINES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          {errors.timeline && (
            <p id="timeline-error" className="error-text">
              {errors.timeline}
            </p>
          )}
        </div>

        {/* Source */}
        <div className="sm:col-span-2">
          <label htmlFor="source" className="label">
            How did you hear about us? <span className="text-accent-400">*</span>
          </label>
          <select
            id="source"
            name="source"
            className={`input ${errors.source ? "input-error" : ""}`}
            value={form.source}
            onChange={(e) => update("source", e.target.value)}
            aria-invalid={Boolean(errors.source)}
            aria-describedby={errors.source ? "source-error" : undefined}
            disabled={isSubmitting}
          >
            <option value="" disabled>
              Select an option…
            </option>
            {SOURCES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {errors.source && (
            <p id="source-error" className="error-text">
              {errors.source}
            </p>
          )}
        </div>

        {/* Conditional: revealed when source === "Other" */}
        {form.source === "Other" && (
          <div className="sm:col-span-2 animate-fade-up">
            <label htmlFor="source_detail" className="label">
              Please tell us where <span className="text-accent-400">*</span>
            </label>
            <input
              id="source_detail"
              name="source_detail"
              type="text"
              className={`input ${errors.source_detail ? "input-error" : ""}`}
              placeholder="e.g. A podcast, industry publication, a colleague…"
              value={form.source_detail}
              onChange={(e) => update("source_detail", e.target.value)}
              aria-invalid={Boolean(errors.source_detail)}
              aria-describedby={errors.source_detail ? "source_detail-error" : undefined}
              disabled={isSubmitting}
            />
            {errors.source_detail && (
              <p id="source_detail-error" className="error-text">
                {errors.source_detail}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Server-side failure banner */}
      {status === "error" && serverError && (
        <div
          role="alert"
          className="mt-6 flex items-start gap-3 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300"
        >
          <svg
            className="mt-0.5 h-4 w-4 shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 8v4m0 4h.01" />
          </svg>
          <span>
            {serverError} Please try again, or email us at{" "}
            <a
              href="mailto:info@innomarkstech.co.za"
              className="font-medium underline underline-offset-2"
            >
              info@innomarkstech.co.za
            </a>
            .
          </span>
        </div>
      )}

      {/* Submit */}
      <div className="mt-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="order-2 text-xs leading-relaxed text-slate-500 sm:order-1">
          By submitting, you agree to be contacted about your enquiry.
          Your details are used for this purpose only.
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-primary order-1 w-full sm:order-2 sm:w-auto sm:px-8"
        >
          {isSubmitting ? (
            <>
              <svg
                className="h-4 w-4 animate-spin"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-90"
                  fill="currentColor"
                  d="M4 12a8 8 0 0 1 8-8v4a4 4 0 0 0-4 4H4z"
                />
              </svg>
              Submitting…
            </>
          ) : (
            "Submit Project Discovery"
          )}
        </button>
      </div>
    </form>
  );
}
