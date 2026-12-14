# Newsletter emails (Brevo)

Signup flow once `BREVO_DOI_TEMPLATE_ID` is set in Vercel:

1. Visitor submits the form. The site calls Brevo's double opt-in endpoint.
2. Brevo sends the **confirmation email** (`double-opt-in.html`).
3. Visitor taps "Yes, subscribe me". Brevo adds them to list `BREVO_LIST_ID` (3) and sends them to
   `https://evevolutionhealth.com/newsletter/confirmed`.
4. A Brevo automation ("contact added to list 3") sends the **welcome email** (`welcome.html`).

Without `BREVO_DOI_TEMPLATE_ID` the site falls back to adding contacts straight to the list (no confirmation).

## One-time setup in the Eve's Sisters Brevo account

1. **Authenticate the sending domain.** Senders, Domains & Dedicated IPs → Domains → Add a domain →
   `evevolutionhealth.com`. Add any records Brevo lists that are not already in Dynadot (usually a new
   `brevo-code:` TXT on `@`; the `brevo1._domainkey`/`brevo2._domainkey` CNAMEs already exist). Then Authenticate.
2. **Add the sender.** Senders → Add a sender → name `Eve's Sisters`, email `info@evevolutionhealth.com`.
3. **Confirmation template.** Campaigns → Templates → New template → Paste your code → paste
   `double-opt-in.html`. Subject: `Please confirm your subscription`. From: the sender above.
   In the template settings set the tag to `optin`. Save and activate. Note the template ID.
4. **Welcome template.** Same steps with `welcome.html`. Subject: `Welcome to Eve's Sisters`.
   Replace "Houston, Texas" in the footer with the full mailing address (required for marketing email).
5. **Welcome automation.** Automations → Create → "Welcome message" → entry: contact added to list
   "Eve's Sisters newsletter" (ID 3) → send email: the welcome template → Activate.
6. **Vercel.** Project `shooper909-byte-eves-sisters-health` → Production env vars → add
   `BREVO_DOI_TEMPLATE_ID` = the confirmation template ID → redeploy.
