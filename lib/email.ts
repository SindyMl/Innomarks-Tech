import type { Lead } from "@/types/lead";

/**
 * lib/email.ts — lead notification email via Web3Forms (client-side).
 *
 * IMPORTANT — why this runs in the browser:
 *   Web3Forms' free plan only accepts submissions from a client (browser)
 *   context. Server-side POSTs are rejected with:
 *     "This method is not allowed. Use our API in client side or contact
 *      support with server IP address (Pro plan is required)."
 *   So the notification is fired from the browser (see components/marketing/
 *   LeadForm.tsx) *after* the lead has been stored server-side. The access key
 *   is a public, embed-in-HTML key by design, so exposing it via a
 *   NEXT_PUBLIC_ variable is safe and standard.
 *
 * Behaviour:
 *  - If NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY is set, POSTs the lead to Web3Forms,
 *    which relays it as an email to the inbox tied to that key.
 *  - If not, it logs a formatted preview and returns success so local dev and
 *    preview deploys work without keys.
 *
 * This module is safe to import from client components: it only uses `fetch`
 * and NEXT_PUBLIC_ environment variables.
 */

/** Web3Forms access key (public by design). Set NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY. */
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? "";

/** Web3Forms submission endpoint. Override with NEXT_PUBLIC_WEB3FORMS_ENDPOINT. */
const ENDPOINT =
  process.env.NEXT_PUBLIC_WEB3FORMS_ENDPOINT ??
  "https://api.web3forms.com/submit";

/** Friendly sender name shown on the notification email. */
const FROM_NAME =
  process.env.NEXT_PUBLIC_EMAIL_FROM_NAME ?? "Innomarks Tech Website";

function subjectFor(lead: Lead): string {
  return `New Lead: ${lead.company_name} — ${lead.budget_range}`;
}

function textFor(lead: Lead): string {
  const lines = [
    "A new lead was submitted through the Innomarks Tech website.",
    "",
    `Company:       ${lead.company_name}`,
    `Contact:       ${lead.contact_name}`,
    `Email:         ${lead.email}`,
    `Budget range:  ${lead.budget_range}`,
    `Timeline:      ${lead.timeline}`,
    `Source:        ${lead.source}${
      lead.source_detail ? ` (${lead.source_detail})` : ""
    }`,
    "",
    "Scope of work:",
    lead.scope_of_work,
    "",
    `Submitted: ${new Date(lead.created_at).toLocaleString("en-ZA")}`,
    "",
    "— Automated notification from innomarkstech.co.za",
  ];
  return lines.join("\n");
}

/**
 * Send (or stub) the lead notification email via Web3Forms.
 * Never throws — an email problem must not fail the lead submission.
 */
export async function sendLeadNotification(
  lead: Lead
): Promise<{ sent: boolean; stubbed: boolean }> {
  const subject = subjectFor(lead);

  if (!ACCESS_KEY) {
    // ---- Stub mode: no access key configured ---------------------------
    console.info(
      `[email:stub] NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY not set — would send "${subject}"\n${textFor(lead)}`
    );
    return { sent: false, stubbed: true };
  }

  // ---- Live mode: submit through Web3Forms (from the browser) ----------
  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: ACCESS_KEY,
        subject,
        from_name: FROM_NAME,
        // Web3Forms uses `email` as the reply-to address.
        email: lead.email,
        // Human-readable body (Web3Forms renders plain fields as a table).
        message: textFor(lead),
        // Structured fields — handy if you later wire up a Web3Forms template.
        company_name: lead.company_name,
        contact_name: lead.contact_name,
        budget_range: lead.budget_range,
        timeline: lead.timeline,
        source: lead.source,
        source_detail: lead.source_detail ?? "",
        scope_of_work: lead.scope_of_work,
        submitted_at: new Date(lead.created_at).toISOString(),
      }),
    });

    const data = (await res.json().catch(() => null)) as {
      success?: boolean;
      message?: string;
    } | null;

    if (!res.ok || !data?.success) {
      console.error(
        "[email] Web3Forms error:",
        data?.message ?? `HTTP ${res.status}`
      );
      return { sent: false, stubbed: false };
    }

    console.info("[email] Lead notification sent via Web3Forms.");
    return { sent: true, stubbed: false };
  } catch (err) {
    console.error("[email] Unexpected error sending notification:", err);
    return { sent: false, stubbed: false };
  }
}
