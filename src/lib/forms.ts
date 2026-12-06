/* ───────────────────────────────────────────────────────────
   Google Sheet submission endpoint.

   Paste your deployed Google Apps Script Web App URL between the
   quotes below (see scripts/google-sheet.gs for the script and
   the setup steps). While it is empty, forms still work and show
   their success message — they simply don't send anywhere yet.
   ─────────────────────────────────────────────────────────── */
export const SHEET_ENDPOINT = 'https://script.google.com/macros/s/AKfycbyqmht5iTlhW_BUXg_QZEYr02C4v9Bk-J0-z2kGztYxxUhSnZe7ZOxvf7DI6mU5-74x_Q/exec';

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
