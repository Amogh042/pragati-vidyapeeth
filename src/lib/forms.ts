/* ───────────────────────────────────────────────────────────
   Google Sheet submission endpoint.

   Paste your deployed Google Apps Script Web App URL between the
   quotes below (see scripts/google-sheet.gs for the script and
   the setup steps). While it is empty, forms still work and show
   their success message — they simply don't send anywhere yet.
   ─────────────────────────────────────────────────────────── */
export const SHEET_ENDPOINT = 'https://script.google.com/macros/s/AKfycbyd-3WbvtMYy03jlQqq5qtY3R_rU5oxKmDpNQAMKYy1Zyk_syHOM8K7QcuzLlmGPComUA/exec';

export type LeadPayload = {
  source: string;
  name?: string;
  phone?: string;
  email?: string;
  interest?: string;
  classAge?: string;
  contactMethod?: string;
  message?: string;
};

export async function submitToSheet(payload: LeadPayload): Promise<void> {
  if (!SHEET_ENDPOINT) return;
  try {
    await fetch(SHEET_ENDPOINT, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
    });
  } catch {
    // Fire-and-forget: a network error here shouldn't block the user,
    // who has already been shown the success message.
  }
}
