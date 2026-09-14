import { Resend } from "resend";
import type { Lead } from "@/types/lead";

/**
 * lib/email.ts — lead notification email (stub).
 *
 * Intended flow: whenever a new lead lands in Supabase, send a notification
 * email to the Innomarks team via Resend (or Web3Forms — see notes below).
 *
 * This module is deliberately written as a *safe stub*:
 *  - If RESEND_API_KEY is configured, it sends a real email through Resend.
 *  - If not, it logs a formatted preview of the email and returns success so
 *    local development and the Vercel preview deploy work without keys.
 *
 * Swapping to Web3Forms instead:
 *  1. Set WEB3FORMS_ACCESS_KEY (and optionally WEB3FORMS_ENDPOINT).
 *  2. Replace the `resend.send()` call with a POST to the Web3Forms endpoint:
 *
 *       await fetch(process.env.WEB3FORMS_ENDPOINT!, {
 *         method: "POST",
 *         headers: { "Content-Type": "application/json", Accept: "application/json" },
 *         body: JSON.stringify({
 *           access_key: process.env.WEB3FORMS_ACCESS_KEY,
 *           subject: subject(lead),
 *           from_name: "Innomarks Tech Website",
 *           ...fields,
 *         }),
 *       });
 *
 * Everything else in this file stays the same.
 */

/** Where notifications are sent. Override with LEAD_NOTIFICATION_EMAIL. */
const NOTIFICATION_TO =
  process.env.LEAD_NOTIFICATION_EMAIL ?? "info@innomarkstech.co.za";

/** Verified Resend sender. Override with EMAIL_FROM (must be domain-verified). */
const EMAIL_FROM =
  process.env.EMAIL_FROM ?? "Innomarks Tech Website <onboarding@resend.dev>";

/** Single shared instance; created lazily so a missing key never throws at import time. */
let resend: Resend | null = null;
function getResend(): Resend | null {
  if (!process.env.RESEND_API_KEY) return null;
  if (!resend) resend = new Resend(process.env.RESEND_API_KEY);
  return resend;
}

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

/** Minimal HTML wrapper so the email renders nicely in Resend's preview. */
function htmlFor(lead: Lead): string {
  const row = (label: string, value: string) =>
    `<tr><td style="padding:6px 14px 6px 0;color:#64748b;font-weight:600;white-space:nowrap;vertical-align:top">${label}</td><td style="padding:6px 0;color:#0f172a;vertical-align:top">${value}</td></tr>`;

  const details = [
    row("Company", lead.company_name),
    row("Contact", lead.contact_name),
    row("Email", `<a href="mailto:${lead.email}">${lead.email}</a>`),
    row("Budget range", lead.budget_range),
    row("Timeline", lead.timeline),
    row(
      "Source",
      `${lead.source}${lead.source_detail ? ` (${lead.source_detail})` : ""}`
    ),
  ].join("");

  return `<div style="font-family:Inter,Arial,sans-serif;max-width:640px">
  <h2 style="color:#0f172a;margin:0 0 8px">New lead: ${lead.company_name}</h2>
  <p style="color:#475569;margin:0 0 16px">Submitted via the Project Discovery form on the Innomarks Tech website.</p>
  <table style="border-collapse:collapse;font-size:14px">${details}</table>
  <h3 style="color:#0f172a;margin:20px 0 6px">Scope of work</h3>
  <p style="color:#334155;white-space:pre-wrap;margin:0 0 20px">${lead.scope_of_work}</p>
  <p style="color:#94a3b8;font-size:12px;margin:0">View and manage this lead in the admin portal.</p>
</div>`;
}

/**
 * Send (or stub) the lead notification email.
 * Never throws — an email problem must not fail the lead submission.
 */
export async function sendLeadNotification(lead: Lead): Promise<{ sent: boolean; stubbed: boolean }> {
  const subject = subjectFor(lead);
  const client = getResend();

  if (!client) {
    // ---- Stub mode: no API key configured ------------------------------
    console.info(
      `[email:stub] RESEND_API_KEY not set — would send "${subject}" to ${NOTIFICATION_TO}\n${textFor(lead)}`
    );
    return { sent: false, stubbed: true };
  }

  // ---- Live mode: send through Resend ---------------------------------
  try {
    const { error } = await client.emails.send({
      from: EMAIL_FROM,
      to: [NOTIFICATION_TO],
      subject,
      text: textFor(lead),
      html: htmlFor(lead),
    });
    if (error) {
      console.error("[email] Resend error:", error);
      return { sent: false, stubbed: false };
    }
    console.info(`[email] Lead notification sent to ${NOTIFICATION_TO}`);
    return { sent: true, stubbed: false };
  } catch (err) {
    console.error("[email] Unexpected error sending notification:", err);
    return { sent: false, stubbed: false };
  }
}
