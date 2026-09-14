import { NextResponse, type NextRequest } from "next/server";
import { demoModeActive, updateDemoLeadStatus } from "@/lib/demo-data";
import { LEAD_STATUSES, type LeadStatus } from "@/types/lead";

/**
 * PATCH /api/leads/[id] — status update endpoint.
 *
 * Primary path: the admin UI updates Supabase directly from the browser via
 * the supabase client (RLS: authenticated users can update).
 *
 * This route exists for the demo-mode preview (no Supabase configured): it
 * writes status changes to the in-memory demo store so the pipeline can be
 * exercised end-to-end. It 503s when demo mode is off — the browser-side
 * Supabase path is the production mechanism.
 */
export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  if (!demoModeActive()) {
    return NextResponse.json(
      { error: "Not available — use the Supabase client path." },
      { status: 503 }
    );
  }

  let body: { status?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const status = String(body.status ?? "").trim() as LeadStatus;
  if (!(LEAD_STATUSES as readonly string[]).includes(status)) {
    return NextResponse.json({ error: "Invalid status." }, { status: 422 });
  }

  const updated = updateDemoLeadStatus(params.id, status);
  if (!updated) {
    return NextResponse.json({ error: "Lead not found." }, { status: 404 });
  }

  return NextResponse.json({ lead: updated });
}
