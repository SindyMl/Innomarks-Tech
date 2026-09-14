"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { LEAD_STATUSES, type LeadStatus } from "@/types/lead";

/**
 * StatusControl — dropdown that updates a lead's status in Supabase.
 *
 * Renders the pipeline statuses in the required order. While saving it locks
 * the control; on failure it rolls back the UI and shows an inline error.
 */
export default function StatusControl({
  leadId,
  currentStatus,
}: {
  leadId: string;
  currentStatus: LeadStatus;
}) {
  const router = useRouter();
  const [status, setStatus] = useState<LeadStatus>(currentStatus);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleChange(next: LeadStatus) {
    if (next === status || saving) return;
    const previous = status;
    setStatus(next); // optimistic
    setSaving(true);
    setError(null);

    try {
      // Demo mode (no Supabase configured): write to the demo store via the
      // API route. Production path below uses the Supabase client directly.
      const demoMode =
        process.env.NEXT_PUBLIC_DEMO_MODE === "true" &&
        !process.env.NEXT_PUBLIC_SUPABASE_URL;

      if (demoMode) {
        const res = await fetch(`/api/leads/${leadId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: next }),
        });
        if (!res.ok) throw new Error(`Demo update failed (${res.status})`);
      } else {
        const supabase = createClient();
        const { error: updateError } = await supabase
          .from("leads")
          .update({ status: next })
          .eq("id", leadId);

        if (updateError) throw updateError;
      }

      // Refresh server components so the whole page reflects the new status.
      router.refresh();
    } catch (err) {
      // Roll back the optimistic change and surface the error.
      setStatus(previous);
      console.error("[StatusControl] Update failed:", err);
      setError(
        "Couldn't save the new status. Please check your connection and try again."
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <label htmlFor="status" className="label">
        Status
      </label>
      <div className="flex items-center gap-3">
        <select
          id="status"
          value={status}
          disabled={saving}
          onChange={(e) => handleChange(e.target.value as LeadStatus)}
          className="input !w-auto min-w-[10rem] font-medium"
        >
          {LEAD_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        {saving && (
          <span className="inline-flex items-center gap-2 text-xs text-slate-400">
            <svg className="h-3.5 w-3.5 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-90" fill="currentColor" d="M4 12a8 8 0 0 1 8-8v4a4 4 0 0 0-4 4H4z" />
            </svg>
            Saving…
          </span>
        )}
      </div>
      {error && <p className="error-text">{error}</p>}
      <p className="mt-2 text-xs text-slate-500">
        Changes save to the leads table immediately.
      </p>
    </div>
  );
}
