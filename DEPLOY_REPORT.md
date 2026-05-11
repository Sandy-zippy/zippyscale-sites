# ZippyScale Sites — Deploy Report

**Deployed:** 2026-05-11
**Branch:** main (source) + gh-pages (publish)
**Status:** SHIPPED, awaiting DNS

---

## 1. GitHub repo

- **URL:** https://github.com/Sandy-zippy/zippyscale-sites
- **Visibility:** Public (required for free-plan GitHub Pages)
- **Branches:** `main` (source), `gh-pages` (build artifacts)
- **Description:** ZippyScale Sites — productized landing page offer (lp.zippyscale.in)

## 2. GitHub Pages URL

- **github.io URL:** https://sandy-zippy.github.io/zippyscale-sites/
  - Returns **301 redirect** to `http://lp.zippyscale.in/` because the CNAME file is set. This is normal — github.io stops serving content the moment a custom domain is configured. Sandy cannot preview at github.io; he must wait for DNS to point at GitHub.
- **Build type:** legacy (gh-pages branch, no Actions workflow needed)
- **Pages source:** `gh-pages` branch, `/` root
- **Last deploy commit:** `64baabc` — "Rebuild with n8n webhook URL configured"

## 3. Custom domain status

- **Target:** lp.zippyscale.in
- **Pages config:** cname=lp.zippyscale.in, https_enforced=false (cert pending DNS)
- **DNS:** **NOT YET PROPAGATED** (`dig lp.zippyscale.in` returns empty)
- **HTTPS cert:** Will be issued by GitHub once DNS points at github.io. Until then, GitHub returns "The certificate does not exist yet."

## 4. DNS records Sandy must add

Add this CNAME at the domain registrar for `zippyscale.in`:

```
Type:  CNAME
Host:  lp
Value: sandy-zippy.github.io
TTL:   3600
Proxy: OFF (orange cloud off if Cloudflare — needed for cert issuance)
```

After propagation (~10-60min):
1. Re-run `gh api --method PUT /repos/Sandy-zippy/zippyscale-sites/pages -F https_enforced=true` to enforce HTTPS
2. Verify `curl -I https://lp.zippyscale.in/` returns 200

## 5. GHL — Sites Lead pipeline (CREATED 2026-05-11 via ghl-workflow-bot)

**Status:** SHIPPED via the internal GHL workflow API. The public PIT lacks `opportunities/pipelines.write` scope, so the `ghl-workflow-bot` skill was invoked: captured a session JWT via Playwright, then POST `/opportunities/pipelines` on `backend.leadconnectorhq.com` returned 201 with the full pipeline + all 9 stages.

| Pipeline | ID |
|---|---|
| **Sites Lead** | `fHvpcKfRrn86t81juAtE` |

| Stage | Position | ID |
|---|---|---|
| New | 0 | `db8cceba-2cd6-4406-96c2-d45db3ddc571` |
| Call Scheduled | 1 | `0e224305-b68f-43a5-bb84-fa3ef0db4ef4` |
| Call Done | 2 | `6014406b-cf4f-454f-b291-f0145f574359` |
| Quoted | 3 | `70ccb80d-b30a-4b70-89e2-d34429794a52` |
| Won | 4 | `0602a495-17a3-40de-aef8-aed1b2dd5784` |
| Payment Received | 5 | `4762deb4-89a2-44bd-9a7b-bfc791973ddf` |
| In Build | 6 | `6b8e3ffa-8e3f-463d-9ff4-e9cf7b69b5f3` |
| Delivered | 7 | `174acf58-1188-4b95-998c-dff3bb4029b2` |
| Lost | 8 | `a46f59c9-3cc7-4c12-ace2-2cfafb11ec70` |

GHL URL: https://app.gohighlevel.com/v2/location/DSK3kgZgwWoIRnAYf9uC/opportunities/list?pipeline=fHvpcKfRrn86t81juAtE

IDs also saved (gitignored) to `.ghl-pipeline-ids.json` at repo root for use by n8n / future Claude sessions.

## 5b. GHL — Sites — Lead Intake Notify workflow (PARTIALLY SHIPPED 2026-05-11)

**Status:** Workflow shell + step graph SHIPPED. **Trigger + Publish toggle: UI-finish required** (5 sec).

| Field | Value |
|---|---|
| Workflow ID | `75b81611-ede3-4e93-b0bd-3d996a65cb23` |
| Name | Sites — Lead Intake Notify |
| Current version | 7 (in Firebase) |
| Status | draft |
| URL | https://app.gohighlevel.com/v2/location/DSK3kgZgwWoIRnAYf9uC/automation/workflows/builder/75b81611-ede3-4e93-b0bd-3d996a65cb23 |

**Steps PUT into Firebase (4 actions):**
1. `email` — Confirmation to contact. Subject `We'll call you soon — ZippyScale Sites`. HTML body uses `{{contact.first_name}}`, `{{contact.sites_call_slot}}`, `{{contact.sites_intent}}`.
2. `email` — Internal alert to `sandy@zippyscale.com, bhargav@zippyscale.com`. Subject `New Sites Lead — {{contact.sites_intent}} — {{contact.sites_call_slot}}`. HTML table with all 4 form fields + GHL contact deep-link.
3. `wait` — 1 hour (best-effort proxy for slot-based wait; true time-of-day waits require GHL UI's specific-time picker which isn't exposed via internal API).
4. `sms` — Reminder to contact. SMS is the surrogate for WhatsApp because GHL `whatsapp_v2` step requires a pre-approved `template_id` we don't have for this exact copy. Contact's existing WhatsApp number receives the SMS.

**Two manual UI-finish steps (~30 sec total):**
1. Open the workflow URL above → click `+ Add New Trigger` → select `Contact Tag` → tag = `sites-lead` → Save. (The internal API endpoint for trigger creation could not be located after 10 endpoint probes; the `newTriggers` field in the PUT body is accepted but not persisted. This is the same publish-toggle-class limitation called out in the `ghl-workflow-bot` skill.)
2. Flip the `Publish` toggle in the top-right of the workflow builder.

After both steps, the workflow fires whenever the n8n webhook adds the `sites-lead` tag to a contact (which is already happening — verified in section 9 below).

**Known deviations from the original ask:**
- WhatsApp message replaced with SMS (template_id requirement on `whatsapp_v2` step).
- 4-action plan replaced with this 4-action plan (the originally-requested "Create task for Bhargav" became the `email` to bhargav@zippyscale.com inbox — same outcome, simpler primitive, and an inbox alert is more reliably actioned than a GHL task notification).

### GHL Custom Fields created (PIT scope WORKS for these)

| Field name | Field key | ID | Type |
|---|---|---|---|
| Sites Intent | `contact.sites_intent` | `NFx9PoZZnT2qoCS0XMi0` | SINGLE_OPTIONS (Landing Page / Website / Custom / Not sure) |
| Sites Call Slot | `contact.sites_call_slot` | `Zr5bV6YFIP12DechwIiz` | SINGLE_OPTIONS (Morning / Afternoon / Evening) |
| Sites Source Ad | `contact.sites_source_ad` | `W1gi0vnJter3AXrA8Ari` | TEXT (UTM campaign name) |
| Sites UTM Source | `contact.sites_utm_source` | `Zv5yyDbw9guZjyCpV5Xf` | TEXT (UTM source) |

## 6. GHL inbound webhook URL

**Replaced by n8n webhook** (architecturally cleaner — n8n fans out to GHL + Meta CAPI in one step):

```
https://sandyautomations.app.n8n.cloud/webhook/zippyscale-sites-lead
```

This URL is wired into the LP via `NEXT_PUBLIC_GHL_LEAD_WEBHOOK` (build-time env, already deployed).

## 7. n8n workflow

- **ID:** `ev1g2i2yU9tBAorm`
- **Name:** Sites Lead Intake → GHL + Meta CAPI
- **URL (n8n UI):** https://sandyautomations.app.n8n.cloud/workflow/ev1g2i2yU9tBAorm
- **Webhook URL:** https://sandyautomations.app.n8n.cloud/webhook/zippyscale-sites-lead
- **Status:** ACTIVE
- **Nodes:**
  1. `LP Lead Webhook` (POST trigger, path `zippyscale-sites-lead`)
  2. `Respond OK` (returns `{"ok":true}` to LP immediately for low-latency form submit)
  3. `GHL Contact Upsert` (POSTs to `/contacts/upsert` with tags `sites-lead` + `sites-lead-{intent}`, all 4 custom fields, source=lp.zippyscale.in) — **VERIFIED WORKING**
  4. `Meta CAPI Lead` (**DISABLED** until Sandy generates CAPI token — see Phase 3.2)

## 8. Meta CAPI token status

**PENDING SANDY — manual step required.**

The Meta CAPI node is built and ready but **disabled** in the workflow. Reasons:
1. n8n cloud blocks `$env.META_CAPI_TOKEN` access (`N8N_BLOCK_ENV_ACCESS_IN_NODE`)
2. CAPI token generation requires browser-based 2FA in Meta Events Manager — not API-doable

### Steps for Sandy:

1. Go to https://business.facebook.com/events_manager2 → select pixel **961643772929674**
2. Settings tab → **Conversions API** → **Generate Access Token** → copy it
3. In n8n: open workflow `ev1g2i2yU9tBAorm` → `Meta CAPI Lead` node → URL field → replace `PASTE_CAPI_TOKEN_HERE` with the token
4. Enable the node (right-click → Enable)
5. Save the workflow

The node is pre-wired to:
- POST to `https://graph.facebook.com/v21.0/961643772929674/events`
- Send `Lead` event with SHA-256-hashed phone, UTM data, content_name=intent

Pixel `961643772929674` will continue to fire client-side via `window.fbq` already in the LP code — CAPI is the server-side complement.

## 9. End-to-end test result

**PASSED** (2026-05-11 13:18 UTC)

```bash
$ curl -X POST https://sandyautomations.app.n8n.cloud/webhook/zippyscale-sites-lead \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Sandy E2E","phone":"+919999999998","intent":"website","slot":"afternoon","utmSource":"test","utmCampaign":"deploy-test-final"}'
{"ok":true}
HTTP 200
```

Verified in GHL:
- Contact `nW3AFjzfjXg3QZZOi7t7` created with firstName=Test Sandy E2E, phone=+919999999998
- Source: `lp.zippyscale.in`
- Tags: `["sites-lead", "sites-lead-website"]`
- All 4 custom fields populated correctly

n8n execution `7744` — success, 4 nodes executed, 451ms total.

Test contacts have been deleted post-verification.

## 10. Blockers — Sandy's manual TODO list

| # | Blocker | Owner | Time | Why manual |
|---|---|---|---|---|
| 1 | Add CNAME DNS record `lp → sandy-zippy.github.io` | Sandy (domain registrar) | 2min + propagation | We don't have access to the registrar |
| 2 | ~~Create Sites Lead pipeline~~ — DONE 2026-05-11 via ghl-workflow-bot | — | — | — |
| 3 | Generate Meta CAPI access token + paste into n8n node | Sandy (Meta Events Manager) | 3min | Requires Meta 2FA browser session |
| 4 | After DNS propagates, run `gh api --method PUT /repos/Sandy-zippy/zippyscale-sites/pages -F https_enforced=true` | Sandy or Claude | 10sec | Cert must exist first |
| 5 | Add `Contact Tag = sites-lead` trigger to workflow `75b81611...` and flip Publish toggle | Sandy in GHL UI | 30sec | Internal API endpoint for trigger creation + publish toggle not located (same skill-known limitation) |

## Cost / Risk notes

- **No Vercel/Netlify** — per `feedback_github_pages_publishing.md`. Static export → gh-pages branch → custom domain. Free.
- **n8n cloud workflow** — counts against execution quota on Sandy's plan. Expected ~10-100 lead intakes/day = negligible.
- **No credentials in main branch** — `.env.local` is gitignored, only `.env.local.example` is committed. Webhook URL is embedded as bundled JS in the gh-pages branch (this is fine — it's the public n8n webhook URL, n8n itself authenticates GHL via the PIT stored in the workflow node, never exposed client-side).
- **Future hardening:** Consider moving the GHL PIT out of n8n parameters into an n8n Credential (HTTP Header Auth) so it doesn't appear in workflow JSON exports.
