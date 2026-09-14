import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { sendLeadNotification } from "@/lib/email";
import {
  demoModeActive,
  insertDemoLead,
} from "@/lib/demo-data";
import {
  validateLeadInput,
  normalizeStatus,
  type Lead,
} from "@/types/lead";

/**
 * POST /api/leads — lead submission handler.
 *
 * Flow:
 *  1. Parse + validate the JSON body (same rules as the client form).
 *  2. Insert into the Supabase `leads` table via the server client (anon
 *     role → RLS "Public can insert leads" policy applies).
 *  3. Fire the notification email stub (Resend when configured, logged
 *     otherwise) — never blocks or fails the request.
 *  4. Return the created lead so the client can show a confirmation.
 *
 * Keeping this in a Route Handler (rather than inserting directly from the
 * browser) gives one place to validate, normalise, and notify.
 */
export async function POST(request: NextRequest) {
  // ---- 1. Parse & validate -------------------------------------------------
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body — expected JSON." },
      { status: 400 }
    );
  }

  const input = (body ?? {}) as Record<string, unknown>;
  const payload = {
    company_name: String(input.company_name ?? "").trim(),
    contact_name: String(input.contact_name ?? "").trim(),
    email: String(input.email ?? "").trim(),
    scope_of_work: String(input.scope_of_work ?? "").trim(),
    budget_range: String(input.budget_range ?? "").trim(),
    timeline: String(input.timeline ?? "").trim(),
    source: String(input.source ?? "").trim(),
    source_detail:
      input.source_detail != null ? String(input.source_detail).trim() : null,
  };

  const { valid, errors } = validateLeadInput(payload);
  if (!valid) {
    return NextResponse.json(
      { error: "Please correct the highlighted fields.", errors },
      { status: 422 }
    );
  }

  // ---- 2. Insert into Supabase (or the demo store) --------------------------
  // Demo mode: when NEXT_PUBLIC_DEMO_MODE=true and Supabase isn't configured,
  // keep the submission in an in-memory store so the full flow can be demoed.
  const demo = demoModeActive();

  let lead: Lead;

  if (demo) {
    lead = insertDemoLead({
      company_name: payload.company_name,
      contact_name: payload.contact_name,
      email: payload.email,
      scope_of_work: payload.scope_of_work,
      budget_range: payload.budget_range,
      timeline: payload.timeline,
      source: payload.source,
      // Empty string → null keeps the column tidy.
      source_detail: payload.source_detail || null,
    });
  } else {
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
      // No Supabase configured (e.g. a bare local run) — fail loud but safely.
      console.error(
        "[api/leads] NEXT_PUBLIC_SUPABASE_URL is not set; cannot store lead."
      );
      return NextResponse.json(
        {
          error:
            "The form backend isn't configured yet. Please email info@innomarkstech.co.za directly.",
        },
        { status: 503 }
      );
    }

    const supabase = await createClient();

    const { data, error } = await supabase
      .from("leads")
      .insert({
        company_name: payload.company_name,
        contact_name: payload.contact_name,
        email: payload.email,
        scope_of_work: payload.scope_of_work,
        budget_range: payload.budget_range,
        timeline: payload.timeline,
        source: payload.source,
        // Empty string → null keeps the column tidy.
        source_detail: payload.source_detail || null,
      })
      .select("id, company_name, contact_name, email, scope_of_work, budget_range, timeline, source, source_detail, status, created_at")
      .single();

    if (error || !data) {
      console.error("[api/leads] Supabase insert failed:", error?.message);
      return NextResponse.json(
        {
          error:
            "We couldn't save your request just now. Please try again shortly.",
        },
        { status: 500 }
      );
    }

    lead = { ...data, status: normalizeStatus(data.status) };
  }

  // ---- 3. Notification email (stub-safe) ------------------------------------
  // Deliberately not awaited-fatal: a notification failure must never
  // turn a successful submission into an error for the visitor.
  const emailResult = await sendLeadNotification(lead);
  if (!emailResult.sent && !emailResult.stubbed) {
    console.warn("[api/leads] Lead stored, but notification email failed.");
  }

  // ---- 4. Done ---------------------------------------------------------------
  return NextResponse.json({ lead }, { status: 201 });
}
