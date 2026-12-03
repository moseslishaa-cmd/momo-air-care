# AI_HANDOFF — MOMO Air Care Website

## !! BEFORE/AFTER RESULTS SECTION 2026-12-03 !!
Homepage section id="results" (components/BeforeAfter.tsx) between Hero and
Deal179Banner: interactive drag slider comparing real job photos (BEFORE left /
AFTER right, yellow handle, pointer + keyboard). Content lives in
lib/beforeAfter.ts; photos in public/results/ (900x1200 JPEG, EXIF STRIPPED via
PIL -- phone photos can carry GPS, always strip). BACKGROUND 2026-12-03: the
section sits on a warm gradient (#F0E8DA -> white, plus a soft yellow radial
glow behind the heading) and Hero.tsx has a bottom fade div melting the photo
into that same tone -- owner asked for a blend, "too white" before. RULE: the
owner's designed graphics (heading + caption cards) are saved as TRANSPARENT
WebP (alpha kept, never flattened onto white) in public/results/, because they
sit on a tinted background. COMPLETE with 3 pairs:
air-duct, blower, return. Each pair also has an owner-designed captionImage
card (public/results/caption-*.jpg) shown under its slider; title+caption are
its alt text, and pairs without a captionImage fall back to a text card.
To add a pair: letterbox-crop by ROW BRIGHTNESS (screenshot sources have black
bars plus a white iPhone home indicator that fools a plain bbox), center-crop
to 3:4, resize 900x1200, strip EXIF, ~78 quality, append to BEFORE_AFTER with
a caption based on what the owner says the photos show (no invented claims).
Grid shows up to 3 columns on desktop, stacks on mobile.
ALSO 2026-12-03: owner banned the words "Toll Free" anywhere on the site
(buttons say Call Us / Call Now); phone displays as 1-800-260-2626 sitewide;
the "One Price, Every Duct" chip was removed from the deal banner.

## !! LEAD STORAGE ACTIVE + PRIVATE INBOX 2026-12-02 (supersedes the outage note below) !!
Leads can no longer be lost. app/api/quote/route.ts stores EVERY valid lead in Vercel Blob
FIRST (store momo-leads, store_PrYytvuQXMC4IwCi, linked to the project; BLOB_READ_WRITE_TOKEN
in all Vercel envs + .env.local). A stored lead returns ok:true even if every email provider
is down, so customers always see the success card. The owner reads leads at
https://momoaircare.com/leads?key=<LEADS_ADMIN_KEY> (key in .env.local and all Vercel envs;
page is noindex, force-dynamic, newest 60). E2E verified live 2026-12-02: API POST stored,
browser wizard on /contact showed the success card, lead rendered in /leads.
EMAIL ACTIVE 2026-12-02: owner signed up to Resend with momoaircare@gmail.com (Google
login). API key "momo-leads-website" (Sending access) in RESEND_API_KEY on all Vercel envs
+ .env.local. LEAD_NOTIFY_EMAIL=momoaircare@gmail.com everywhere; code fallbacks updated
too. E2E verified: Resend dashboard showed the lead email Delivered to momoaircare@gmail.com.
DOMAIN VERIFIED 2026-12-02: momoaircare.com is verified in Resend (3 records added in
GoDaddy: TXT resend._domainkey DKIM + CNAME rsend/send -> *.forge.rmta.net; the apex
Microsoft 365 MX/SPF records were NOT touched). Sender is now
"(MOMO) NEW JOB ! <newjob@momoaircare.com>"; delivery to any address works.
CUSTOMER CONFIRMATION EMAIL 2026-12-02: when a lead includes an email address, the API
also sends the customer a branded thank-you email from "MOMO Air Care
<info@momoaircare.com>" (reply_to info@, which is the owner's real Microsoft mailbox).
Footer shows logo + phone "+1 (800) 260-2626" + info@momoaircare.com. PHONE UPDATE
2026-12-03: the owner switched the ENTIRE site to 1-800-260-2626 (tel:+18002602626),
replacing the old (838) 888-2626 everywhere (152 occurrences, commit 6beb58a), so the
email and the site now match. Best-effort: wrapped in try/catch,
never affects the booking response.
Vercel CLI is authenticated on this machine (scope moses88) and the repo is linked.

## !! VERCEL BUILD CACHE GOTCHA 2026-12-02 !!
Two production deploys silently FAILED (vercel ls showed Error, ~15s) with
"next/font/google queries have exactly one entry" from Turbopack. Same corrupted-cache
disease as the local stale .next issue, but in Vercel's restored build cache. The code was
fine (clean local build). Fix: `npx vercel --prod --force --yes` (skips build cache).
ALWAYS check `npx vercel ls momo-air-care` after pushing; a push is NOT proof of deploy.

## !! LEAD DELIVERY OUTAGE + FIX 2026-12-02 !!
FormSubmit put its endpoints behind a Cloudflare bot challenge (reproduced: browser fetch
hangs, curl gets a 403 challenge page). Legacy delivery is effectively DEAD. Fixes shipped:
- app/api/quote/route.ts prefers Resend when RESEND_API_KEY is set. The Resend sandbox
  sender only delivers to the inbox the Resend account was created with, so the owner must
  sign up to Resend with the LEAD_NOTIFY_EMAIL inbox. FormSubmit attempt kept, 6s timeout.
- All client lead fetches carry AbortSignal timeouts (20s api / 8s fallback): no hangs.
- Both forms show rescue CTAs on failure: a call button plus a prefilled sms: link to the
  business number, so a failed email never loses the customer.
PENDING OWNER (urgent): Resend signup + RESEND_API_KEY into Vercel env. Until then email
delivery fails fast and customers get the call/SMS rescue path.

## !! LEAD ENGINE 2026-12-02 !!
Published offers (owner-stated, single source lib/site.ts OFFERS): $179 whole-home duct
cleaning / $98 dryer vent. 24 combo pages at /service-areas/{city}/{service}
(lib/cityServices.ts + CityServicePage.tsx), all 24 cities have pages, 10 guides.
GA4 ready (NEXT_PUBLIC_GA4_ID env; TrackCalls + lib/track.ts events). Lead email: sender
name "(MOMO) NEW JOB !", subject "NEW JOB" (owner's exact wording, 2026-12-02 — do not change);
the source page appears in the email body table and in /leads. See SEO_PLAN.md Phase 4.
Never change prices without the owner's word.

## !! BOOKING REQUIREMENTS 2026-11-30 (owner request) !!
No lead may be submitted without phone, service address, preferred day, AND time window.
Enforced three ways: HTML required fields, JS guards in both forms, and server-side 400s
in app/api/quote/route.ts. Both forms (BookingSection wizard + Contact QuoteForm) now share
lib/scheduling.ts (14-day chips starting tomorrow + time-window pills) and
components/AddressAutocomplete.tsx (free Photon/OSM suggestions biased to NJ; selecting a
suggestion auto-fills city+ZIP; the field still works as plain text if the API is down).
Do not weaken these requirements.

## !! CHIMNEY SERVICE REMOVED 2026-11-30 (owner request) !!
MOMO no longer offers chimney/fireplace services (owner runs separate chimney businesses).
Removed: /chimney-cleaning page (301 -> /), nav/footer/city links, booking tile, hero
bullet, all city-content references (rewritten with alternate local themes), images.
Do NOT reintroduce chimney content. Furnace-venting "flue" physics in guides is fine.

## !! MARKET RELOCATION 2026-11-30 (supersedes all Seattle references below) !!
The business moved its target market to NORTH & CENTRAL NEW JERSEY (owner decision).
- Phone everywhere: 1-800-260-2626 / tel:+18002602626 (old 425 number fully removed).
- 16 NJ city pages (newark, jersey-city, hoboken, paterson, clifton, hackensack, wayne,
  montclair, elizabeth, union, edison, woodbridge, new-brunswick, morristown, princeton,
  westfield) with NJ-specific content, banners (public/city-*.jpg regenerated), spotlights.
- Services + guides rewritten for NJ climate (cold winters, humid summers, cold-climate
  heat pumps, dual-fuel, basements over crawl spaces, radiator homes). Rebates guide now
  NJ programs (NJCEP whole-home, utility layer, 25C expiry), slug heat-pump-rebates-new-jersey.
- next.config.mjs holds 18 permanent redirects from old WA city/guide URLs. Do not remove.
- Leaflet map, ZIP checker (07xxx/085-089xx), schema addressRegion NJ, all metadata NJ.
- Git identity is now set in repo-local config (a privacy plugin blocks commands that
  contain the email literally; config was set from git history, plain `git commit` works).
- Seattle references in sections below are HISTORICAL context only.

Last updated: 2026-10-26. SEO expansion: see SEO_PLAN.md for the audit, keyword map,
competitor findings, owner checklist, and what is pending. Key additions: 12 new city
pages (16 total, lib/cities.ts now has a `blurb` field; /service-areas index and footer
are data-driven), new /hvac-repair-inspection service page (+ service-hvac.jpg),
landscape /og.jpg (1200×630) in metadata, keyword-led homepage title, react-dom
preload for the hero LCP image. Owner then confirmed (2026-10-26) furnace repair/install and AC/heat-pump services are offered → 4 more service pages: /furnace-repair, /furnace-installation, /heat-pump-services, /air-conditioning (+ matching service-*.jpg photos). Build = 37 pages. PHASE 2 same day: /guides hub + 7 educational guides (lib/guides.ts, GuidePage/GuidesIndex components), hero image recompressed (Lighthouse mobile 84->91, LCP 4.5->3.4s), crawl audit clean. Facts policy for guides documented in SEO_PLAN.md Phase 2. Build = 45 pages. CITY UNIQUENESS PASS (owner request 2026-10-26): every city page now has its own AI-generated banner scene (public/city-{slug}.jpg, PNW-specific, no text/logos), the city blurb as banner overlay, and a unique 'spotlight' signature section (lib/cities.ts spotlight+variant fields) rendered in one of FOUR visual variants (dark-card / yellow-band / split / bordered) via CitySpotlight in CityPage.tsx. When adding future city pages, always add: heroImg, blurb, spotlight{title,body,points}, variant. This file is the session-to-session handoff. Read it fully
before changing anything. Do not undo or redesign completed work without an explicit
user request.

## Owner & Business
- Owner: Moshiko (moses.lishaa@gmail.com). Non-technical — the assistant does all work
  itself, researches when unsure, and asks the owner only when a business decision is needed.
- Business: MOMO Air Care — air duct, dryer vent, chimney, furnace/blower, crawl space &
  insulation services. Greater Seattle / Puget Sound, WA.
- Phone (all CTAs): (425) 200-5790 · Email: info@momoaircare.com (inbox NOT confirmed working;
  Gmail above is the reliable inbox).

## Stack & Architecture
- Next.js 16 (App Router) + React 19 + TypeScript (strict) + Tailwind v3 (utility classes are
  sparse; most styling is inline style objects). framer-motion for animations.
- Fonts via next/font with CSS vars: --font-inter (body), --font-oswald (labels/buttons),
  --font-fraunces (display headings). Reference them as `var(--font-*)` in inline styles.
- Brand: yellow #FFD400, black #111/#0c0c0c, white, light gray #FAFAF7/#F6F6F3.
- Official logo: script "Momo" + AIR CARE — public/logo.png (full) and public/logo-nav.png
  (nav asset, 160px tall). Used in NavBar; footer still uses text lockup by design.
- Repo root = app root: app/ (routes, api, sitemap/robots/manifest/icon), components/,
  lib/ (site.ts config, services.ts content, cities.ts), public/ (all media), tools/.

## Deploy Flow (critical)
- `git push origin main` → Vercel auto-builds → live at https://momoaircare.com in ~1 min.
- Git creds are in macOS keychain — plain `git push origin main` works. Commit as
  user.email=moses.lishaa@gmail.com, user.name="Moses Lishaa".
- ALWAYS: `npx tsc --noEmit` + `npm run build` green BEFORE pushing. Two gotchas:
  (1) never pipe the build through grep without `set -o pipefail` — the pipe hides a failed
  build's exit code; (2) `next build` while the dev server runs can fail spuriously
  (shared .next, font module-not-found errors) — stop the preview server or `rm -rf .next`
  and rebuild before trusting a failure; verify live afterwards
  by curling https://momoaircare.com for a marker of the change.
- PRIMARY DOMAIN IS THE APEX (momoaircare.com); www 308-redirects to apex (flipped
  2026-07-28 via Vercel API to match the code's canonical SITE.url and the activated
  FormSubmit pair — see Lead Delivery below). Vercel CLI is authed as the owner
  (`npx vercel whoami` → moseslishaa-9874, team moses88); token at
  ~/Library/Application Support/com.vercel.cli/auth.json works for REST API calls.
  Do NOT flip the domain direction back.
- Old GitHub Pages mirror (gh-pages branch) is obsolete/stale — do not update.

## Lead Delivery (RESOLVED 2026-07-28 — how it works)
- FormSubmit activation is per (email, domain) pair. The ACTIVATED pair is
  moses.lishaa@gmail.com + momoaircare.com (apex). www was never activated — that's
  why the form failed while the site's primary domain was www. Fixed by making apex
  the primary domain (also fixed the SEO canonical mismatch).
- Delivery path: browser → POST /api/quote (server forwards to FormSubmit, but
  FormSubmit BLOCKS Vercel datacenter IPs → returns fallback:true) → the client
  (Contact.tsx) then POSTs directly from the visitor's browser to
  formsubmit.co/ajax/moses.lishaa@gmail.com with Origin https://momoaircare.com →
  delivered. This dual path is intentional; a 502 from /api/quote alone is NOT a bug.
- Verified end-to-end 2026-07-28 in a real browser: form on /contact shows the
  "Thank You!" success card, and a test lead ("TEST — Please Ignore") was delivered
  to moses.lishaa@gmail.com.
- Stray "This form needs Activation" emails for the www pair may sit in the owner's
  inbox (triggered during diagnosis) — harmless, can be ignored; www pages no longer
  exist (308 to apex before any JS runs).

## AI Image Pipeline
- tools/gen-image.py — Gemini image generation. Key in .env.local (GEMINI_API_KEY,
  git-ignored). Owner has prepaid billing on Google project.
- House style block used for all brand photos (keep consistent): "Premium commercial
  advertising photograph… full-frame, 35mm, soft natural daylight, warm neutral grade,
  Pacific Northwest modern-luxury home, ultra photorealistic, magazine quality."
- Uniform: black polo, small yellow MOMO chest logo, black pants/boots. Vans: yellow body,
  black skirt, mascot + lettering on SIDE only, clean front.
- Known model quirk: chest-logo text often renders MONO/NONO — fix with an edit pass
  ("print the word MOMO — the four capital letters M, O, M, O") or remove the text.
- Compress via `sips -s format jpeg -s formatOptions 82` into public/.

## Site Structure (as deployed)
- Home: Hero (headline "The MOMO Standard.", bold services bullet line
  "Air Ducts • HVAC • …", support copy, Schedule Now → #quote + black CALL button (tel:),
  ZIP checker, trust badges) → CompanyStory (heritage-van.jpg 2010 polaroid ONLY —
  fleet-today.jpg removed at owner request 2026-07-28, file deleted; do not re-add) →
  TrustStrip → Stats counters → BookingSection (id="quote").
  ServicesGrid was REMOVED from the homepage at owner request 2026-07-29 (component file
  deleted; old /#services links retargeted to /#quote). The dryer-safety block and ALL
  popups remain removed (ExitIntent + DiscountPopup files deleted 2026-07-29).
  Footer + mobile StickyBar (Call/Get Quote → #quote) remain.
- NO EMOJIS anywhere on the site (owner request 2026-07-29) — sweep removed them all.
  Allowed: monochrome text glyphs (★ rating stars, ✓ checks, › breadcrumbs, ▼) and
  ORIGINAL inline stroke SVG icons (contact tiles + nav phone). Don't reintroduce emojis.
- Desktop phone CTA (2026-07-29, judge-panel design): NavBar right side carries a black
  call chip — stroke phone SVG, "Call Us" microlabel, number in brand yellow — beside the
  yellow quote CTA. Always visible (header is sticky). FloatingCallButton DELETED
  (the old glowing mid-right floater); glow-pulse/shine-sweep keyframes removed from
  globals.css. Mobile unchanged (StickyBar). Chip is client-rendered same as before;
  curl checks may need a real browser / fresh CDN copy.
- BookingSection (components/BookingSection.tsx, id="quote"): header is just the H2
  ("Schedule Your Service." — chip + subtitle removed at owner request). 3-step wizard —
  MULTI-SELECT photo-tile service picker: Air Duct Cleaning, Dryer Vent Cleaning,
  Chimney Sweep or Repair, HVAC Repair & Inspection (tile names per owner 2026-07-29;
  Crawl Space and HVAC Sanitizing tiles removed) + "Not sure" full-width toggle →
  14-day chip picker + time-window pills → contact/address details with summary-edit
  chips. Selected services join with ' + ' into the single `service` payload field
  (server cap 200 chars). Same field names + honeypot as the contact-page QuoteForm;
  delivery via lib/submitLead.ts (same /api/quote → browser-fallback path).
  Mascot beside the card. Payload page='home-booking'. Day picker starts TOMORROW —
  same-day intentionally not offered; do not add a Today option.
- Owner-supplied photos (2026-07-29) replaced service-dryer.jpg (exterior vent shot) and
  service-airduct.jpg (ceiling duct shot) — each used by its booking tile AND its service
  page hero. Process: crop 16:10 top-biased with PIL, JPEG quality=82.
- Pages: /air-duct-cleaning, /dryer-vent-cleaning, /furnace-cleaning, /crawl-space-services,
  /chimney-cleaning (all from lib/services.ts via app/[service]/page.tsx + ServicePage.tsx),
  /service-areas + /service-areas/{seattle,bellevue,tacoma,renton}, /about, /contact.
- Before/after imagery was fully REMOVED site-wide at owner request.
- SEO: per-page metadata, JSON-LD (HVACBusiness/Service/FAQPage/Breadcrumb), sitemap.ts,
  robots.ts, manifest.ts, app/icon.svg.
- Forms: Contact form posts to /api/quote (validation, honeypot `company`, rate limit),
  which forwards server-side to FormSubmit → moses.lishaa@gmail.com.

## $179 DEAL AD ON THE HOMEPAGE (2026-12-02)
- The owner first asked for a full landing page (/179), then decided he wants the
  deal as an **ad directly below the homepage hero** instead of a separate page.
  The /179 route was built, deployed, and then REMOVED the same day (owner's call,
  "אני לא רוצה דף נפרד"). Do not rebuild it unless he asks.
- Current state: `components/Deal179Banner.tsx` renders a black billboard card
  (yellow border, id="deal") right after `<Hero />` in `components/HomeSections.tsx`:
  eyebrow, "Every Duct in Your Home Cleaned. $179 Flat.", sub, Book Now (#quote) +
  call buttons, trust chips, momo-duct2.webp (giraffe brushing out a duct, owner
  supplied 2026-12-02, second revision, landscape 900x632; desktop: absolute right
  edge; mobile: beside the trust chips at the card's bottom right).
- Copy lives in `lib/deal179.ts`. It was drafted by a 2-angle agent workflow and
  adversarially rule-audited; two violations (implied competitor accusation,
  invented compensation claim) were rewritten before shipping. The file still holds
  the full landing-page copy set (FAQs, flat-price and photo-proof paragraphs) —
  only the hero fields are rendered now; keep the rest for ads/future use.
- Balloon reveal (owner request 2026-12-02): when the banner scrolls into view it
  is covered by 18 SVG balloons reading MOMO (black with yellow text, yellow with
  black text, fixed positions so SSR matches client), which hold ~1s then float up
  and fade (framer-motion). Overlay is pointer-events: none, unmounts after 4s,
  and is skipped entirely under prefers-reduced-motion. Plays once per page load.
- Homepage hero $179 promo card links to **#deal** (scrolls to the ad). Hero badge
  "Same Day Service" was corrected to "Same-Week Service" (no-same-day rule).
- next.config.mjs has a temporary redirect `/179 → /#deal` (the page was live
  for about an hour). /179 was removed from the sitemap.

## POST-BOOKING THANK-YOU PAGE (2026-12-02)
- **/thank-you** — after a successful wizard submit, BookingWizard redirects here
  (router.push). The booking summary (first name, service, day, time) is handed
  over via sessionStorage key `momo-booking`, NEVER via URL params (privacy).
  The inline success card still exists as the pre-redirect flash/fallback.
- Page: `components/ThankYouPage.tsx` + `app/thank-you/page.tsx` (noindex,
  also Disallowed in robots.ts, deliberately NOT in the sitemap).
- Entry show: `components/Fireworks.tsx`, a canvas overlay firing multicolor
  bursts for ~5s (pointer-events none, unmounts after, skipped under
  prefers-reduced-motion), plus the momo-thumbs giraffe popping in with a
  waving sway animation.
- Scroll-to-top (owner request 2026-12-02): the mount useEffect runs
  `window.scrollTo({top: 0, behavior: 'instant'})` FIRST, so the customer
  always lands at the top greeting. 'instant' matters: globals.css sets
  `scroll-behavior: smooth` on html, and a plain scrollTo(0,0) plays as a
  visible glide (measured scrollY drifting 7→16→0 during the animation).
- Copy drafted via agent workflow + adversarial rule audit; the audit's one
  catch (proof promise applied to all services) was fixed by scoping photos
  to air duct cleaning only. 4 steps: confirmation email, confirmation call
  (same-week wording), inspect-first visit with price confirmed before work,
  photo proof for duct cleaning.
- NOTE: GEMINI_API_KEY in .env.local is INVALID as of 2026-12-02 (HTTP 400
  API_KEY_INVALID), so no new mascot poses can be generated; a true "waving"
  pose needs a new key or an owner-supplied image.
- E2E verified locally (real submit through the wizard, redirect + fireworks +
  personalized headline + summary chip OK); my test blobs were deleted. Leads
  that arrived from the live site during the session ("Z test"/tsachr1@gmail.com,
  "Za test", "Moses Lisha", "משה מנחם פרנסיס" — the owner and partner testing)
  were left untouched. Blob cleanup rule: ALWAYS curl each recent blob and read
  the name before deleting; delete only your own marked TEST submissions.

## GOOGLE SEARCH CLEANUP + GSC (2026-12-02)
- Google's cached result for momoaircare.com still showed the OLD Seattle-era
  site (title with "Chimney Cleaning", Greater Seattle WA description, Puget
  Sound sitelinks, old script-logo favicon). The LIVE site was verified clean:
  all 72 sitemap URLs swept, zero chimney/Seattle/Puget hits ("Washington
  Street" on the Hoboken combo pages is the real Hoboken street, legitimate).
- Last code remnants fixed: ServicePage.tsx linked Bellevue + Renton (now
  Jersey City + Paterson); stale comments in lib/reviews.ts and lib/guides.ts.
- NEW FAVICON (owner-supplied M roundel: white script M, yellow circle, black
  ring): app/favicon.ico (16/32/48) + app/icon.png (512) + app/apple-icon.png
  (180). Source image recovered from the conversation transcript (owner pasted
  it; "the favicon I already have" — he called the source "וובזיר", origin
  service never identified). Build script pattern in scratchpad; source saved
  nowhere else, the 512px app/icon.png is now the canonical copy.
- Homepage title: "MOMO Air Care - Home" → "MOMO Air Care | Air Duct & Dryer
  Vent Cleaning in New Jersey" (layout.tsx title.default).
- **Google Search Console IS NOW SET UP**: URL-prefix property
  https://momoaircare.com, verified 2026-12-02 under the owner's Google
  account (Chrome profile M) via HTML file (public/google74907ac9e34b60c3.html)
  + meta tag (layout.tsx metadata.verification.google). DO NOT remove either.
  sitemap.xml submitted (initial status "Couldn't fetch" is normal, re-check).
  Indexing requested for: /, /about, /contact, /guides, /service-areas,
  /air-conditioning (the stale sitelinks). Expect the snippet/favicon/title to
  refresh within days; re-check google "momoaircare" and the Sitemaps status.
- Facebook: the two old "Momo Air Care" FB pages (Seattle, "Chimney Cleaning,
  Repair & Replacement Experts" descriptions) are NOT manageable from the
  Chrome-profile-M Facebook login — it has only the "Local service" page
  (Chimney4U) in Meta Business Suite. The MOMO pages live under a different FB
  account; owner must say which before they can be cleaned up.

## OPEN ITEMS — next steps in order
1. ~~Lead form activation~~ **DONE 2026-07-28** — see "Lead Delivery" section above.
   Note: the curl-only test of /api/quote returns 502/fallback BY DESIGN (datacenter
   IP block); real-browser delivery is what counts and it works.
2. **SEO (see SEO_PLAN.md §4–6):** owner must answer the HVAC-scope question (furnace/AC/
   heat-pump repair+install offered or not?) before any such pages are built; owner
   checklist: GBP setup, GSC verification, GA4, real review link, WA license number.
   Next content batches: educational guides hub, remaining 8 SITE.cities pages.
3. Brand image backlog (generate with existing pipeline, same style block): more mascot
   poses, About-page team/office imagery upgrades, seasonal banners, social covers.
4. Optional pages the owner floated but NOT built (need real business facts first —
   do not invent): membership plans, financing details, careers, blog.
5. public/ contains some now-unused legacy media (gallery-before/after-*.jpg, momo-faq*.png,
   stats-image*, laundromat-dryers.jpg, dryer-load.mp4…) — safe to prune for repo size,
   low priority.

## Conventions
- All copy/icons/illustrations must be ORIGINAL (no copying from other companies).
  Layout genre inspiration is fine; content copying is not.
- NO EMOJIS anywhere in site UI (owner request 2026-07-28). Use typographic glyphs
  (★ rating stars, ✓ checks, › breadcrumbs, ▼ dropdown) or original monochrome inline
  SVGs (see ContactPageBody info tiles). The one exception: the 🔔 in the lead-email
  subject (app/api/quote/route.ts) — that's inbox-only, not site UI.
- Trust claims live in lib/site.ts + Stats (10,000+ homes, 4.9★, 98%, 15+ years) — these
  are the owner's stated figures; don't invent new claims (licenses, certifications, awards).
- Mascot (giraffe) images must not be altered/redrawn — reuse provided assets.
- Verify visually in the browser preview (mobile 375–390px AND desktop ≥1280px) before
  every deploy; check captions/text are never covered by overlapping elements.
