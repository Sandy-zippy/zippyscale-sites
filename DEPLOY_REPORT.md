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

## 5. GHL — Sites Lead pipeline

**BLOCKER:** The ZippyScale PIT token (`pit-add82ec0-...`) does NOT have the `opportunities/pipelines.write` scope. Public API POST to `/opportunities/pipelines` returns 401 "not authorized for this scope." Per memory `ghl-workflow-bot` skill, pipeline CREATE requires the internal API (browser-session token), not a PIT.

**What I did instead:** Built the lead-intake fan-out via n8n so leads still land in GHL as Contacts with the right tags and custom fields. Pipeline + Opportunity creation can be added to the n8n workflow once Sandy creates the pipeline manually in GHL.

### To finish manually (Sandy, ~5min in GHL UI):

1. GHL → Opportunities → Pipelines → **New Pipeline**
2. Name: `Sites Lead`
3. Stages (9):
   - New
   - Call Scheduled
   - Call Done
   - Quoted
   - Won
   - Payment Received
   - In Build
   - Delivered
   - Lost
4. Save. Note the pipeline ID + 9 stage IDs.
5. Tell Claude the IDs and the n8n workflow will be patched to auto-create an Opportunity per lead.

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
| 2 | Create "Sites Lead" pipeline in GHL UI (9 stages above) | Sandy (GHL UI) | 5min | PIT lacks `opportunities/pipelines.write` scope |
| 3 | Generate Meta CAPI access token + paste into n8n node | Sandy (Meta Events Manager) | 3min | Requires Meta 2FA browser session |
| 4 | After DNS propagates, run `gh api --method PUT /repos/Sandy-zippy/zippyscale-sites/pages -F https_enforced=true` | Sandy or Claude | 10sec | Cert must exist first |
| 5 | (Optional) Build GHL workflow for SMS/WhatsApp confirmation + sandy@zippyscale.com notification email | Sandy in GHL UI | 10min | Public API doesn't expose workflow CREATE — use ghl-workflow-bot skill or build in GHL UI |

## Cost / Risk notes

- **No Vercel/Netlify** — per `feedback_github_pages_publishing.md`. Static export → gh-pages branch → custom domain. Free.
- **n8n cloud workflow** — counts against execution quota on Sandy's plan. Expected ~10-100 lead intakes/day = negligible.
- **No credentials in main branch** — `.env.local` is gitignored, only `.env.local.example` is committed. Webhook URL is embedded as bundled JS in the gh-pages branch (this is fine — it's the public n8n webhook URL, n8n itself authenticates GHL via the PIT stored in the workflow node, never exposed client-side).
- **Future hardening:** Consider moving the GHL PIT out of n8n parameters into an n8n Credential (HTTP Header Auth) so it doesn't appear in workflow JSON exports.
