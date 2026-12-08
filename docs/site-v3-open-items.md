# Catalyst site v3: open items

Branch: `site-v3` (not merged, live site untouched). Updated after the PDF case studies and founder photos came in.
"Need from you" means I can't supply it without inventing it. "Rework" means it exists but should change.

## A. Decisions applied (8 December). Where this block and the older sections below disagree, this block wins.

**Copy and structure**
- **SofPulse:** approved wording used word for word ("SofPulse raised close to $500,000 in eight months. Catalyst manages their brand and marketing."). Hidden until SofPulse gives permission.
- **Founders:** both are titled "Co-Founder" everywhere (About, homepage, six articles). Bios now say each is a specialist across Grow, Lead and Build, Carmen strongest in growth, Maryke strongest in build, both strong in lead. Both show all three pillar chips.
- **No location in marketing copy.** Removed from About, the case pages, the Work page, the Grow page, quote attributions and the booking fallback. The privacy policy still names the regulators because the law asks for it.
- **Industries across the case studies: 8** (faith and ministry, audit and accounting, personalised gifting and retail, travel, sport, fashion, education, health device). That is under 12, so the site says "8 industries" (About, Track record). While SofPulse is hidden the site says **7**, because SofPulse is the only health-device client. Grow Church, New Life and Light Bearers count as one industry (faith). "3 Continents" stays gone. Note: the pillar pages still carry a separate 9-pill "Industries we work in" list from the original site, including some with no case study (Technology Startups, Logistics & Operations). Say if you want it brought in line with the real 8.
- **"Our work" and client quotes** stay as they are. Quotes naming Carmen are untouched.
- **Booking:** the custom `/book` page and its own form are gone. Every "Book an intro call" button (109 links) now opens the Calendly pop-up, with the pillar passed through (Build, Lead or Grow; the Build, Lead and Grow pages pass their own). Calendly loads only when someone clicks; without JavaScript the link opens Calendly directly. Until you send the Calendly link, buttons use the link that was already on the old site (`calendly.com/catalystinnovate/30min`). Bookings are Calendly's alone, so no Formspree form is involved. The old contact pop-up code is left as it is until after launch.
- **Pillar pages trimmed** to: hero, what it is, what we deliver, industries, a short pointer, framework banner, call to action. The step, signal and Why Catalyst copy was moved, not deleted, to a new About section, "How each practice works" (one panel per pillar, linked from the pillar pages, e.g. `/about#how-grow`). Case cards, logo wall, Intensive band and Related services were removed from those pages (they live on Work, About and Services).
- **Light Bearers and SofPulse** each have their own case page, built only from facts already on the site, hidden until permission. Other clients stay as cards.
- **Privacy policy** is live at `/privacy` and linked from every footer, the contact form and the contact form. It names Formspree, Calendly and Vercel Web Analytics. **It is a draft: have it checked before launch.** The legal name and registered address are blank until you send them (see switches).
- **Editorial read-through done:** 215 straight apostrophes made curly, pillar names set as Build / Lead / Grow in running text (still capitals in labels), spelling already consistent (British). The one em dash left is inside a client quote.
- **Homepage title:** the shorter one, now also in the share-card title.
- **FVLN image** labelled "Mockup" wherever the card image appears.
- **FVLN year** on the case page corrected to 2025 (it said 2026; the PDF and Work card say 2025).
- **Cleanup:** 56 unused files deleted from `public/` (547 MB: the old Carmen portraits and all unused stock photos and their card/thumb copies), the unused React files (`App.tsx`, `components/`, `index.tsx`, `types.ts`) deleted after the build and typecheck passed, both re-run clean afterwards. `public/` is now 5.4 MB. Left alone: `maryke-fischer.jpg`, `editorial-meeting.jpg`, `team-at-work.png` (small, unreferenced, not stock; say if they can go).

**AI-generated images (what is on which page)**
- **Home:** Carmen's photo. Maryke's homepage portrait is an older file whose source I can't confirm; please check it.
- **About:** the hero pair, the two team cards, and the four photos in the blue banner.
- **Intensive (hidden for now):** Maryke's hero photo.
- **Replaced:** the small author portraits on the six articles (and their "keep reading" cards), the Insights index and the booking page are now initials, so no AI faces sit beside text people might read as a real byline.
- **Can't replace** the founders' photos on Home and About without real photos (item 40). (The "Illustrative images" notes were removed on 8 Dec at Carmen's request.)
- Not AI: the FVLN card is a mockup (labelled); New Life and Grow Church case images are stock (licence still to confirm, item 24).

## A2. Latest (8 December, later)
- **Calendly confirmed:** `https://calendly.com/catalystinnovate/30min`, event "Intro call", first question a dropdown "What's it about?" (Grow, Lead, Build, Intensive, Not sure yet). **Tested on the real Calendly page:** `?a1=Grow`, `Lead`, `Build`, `Intensive` and `Not sure yet` each fill the dropdown correctly; with no parameter it shows "Select...". Build, Lead and Grow pages send their own name, Intensive links send Intensive, everything else sends nothing. Nothing was booked in testing.
- **Web Analytics:** Vercel's script is in all 20 built pages (`/_vercel/insights/script.js`); Vercel reports it enabled.
- **SofPulse and Light Bearers case pages are live** (both switches on). The Light Bearers AI-integration lines stay off (item 13). The industry count on About is 8 again.
- **Jamie M. quote (Wisdom Warehouse) is live** on Work and Contact: "Jamie M.", Founder, Wisdom Warehouse. The other four quotes are still off.
- **Registered address** is in the privacy policy. There is still no Terms page, and the legal name is still blank.
- **Terms of use drafted** at `/terms`, linked in every footer beside the privacy policy. Covers: what the site is (information, not advice), no guarantee of results, intellectual property, limits of liability, third-party services (Calendly, Formspree, LinkedIn, Instagram), how we contact people who enquire, and governing law (South Africa, courts of Gauteng). It carries a visible "Draft, pending review by a lawyer" notice. **When a lawyer has approved it, set `"terms-reviewed": true` in `site-gates.json` and the notice disappears.** The privacy policy has no such notice yet.
- **Legal name** set to Catalyst Innovation Solutions. **Registered address** shows as "Pretoria, Gauteng, South Africa" only.
- **Quotes:** Jamie M. (Founder) live. Held off, roles recorded and ready: Enasio (Founder, 12K Padel), Maridonna W (Founder and CEO, Burgin-Welch Designs), Stephanie F (Founder and CEO, Travel with Autism). Grow Church leadership stays removed.
- **Articles replaced (item 5 settled).** The six old articles are gone; the six new ones (from Maryke and Carmen) are live on Insights, text identical to the source (checked by script), authors assigned (Maryke Fischer: Vision, Cultural fit, Plans. Carmen Naidoo: Brand, Non-profits, AI; both "Co-Founder"; each byline, author card and Insights card shows that founder's photo, the same AI-generated founder photos as About), no dates, no dashes. Old article links redirect to `/insights`. Pages use a single-column reading layout with a lead paragraph, two pull quotes each (verbatim sentences from the article), a reading-progress bar and a closing author card. Pillar tags I chose: Vision, Cultural fit: Lead. Plans, Non-profits, AI: Build. Brand: Grow. Read times are worked out from word count. The article art panels are still the coloured word blocks (item 38, article images). Each article has its own switch (`article-vision`, `article-cultural-fit`, `article-plans`, `article-brand`, `article-nonprofits`, `article-ai`), all on; the draft note said "awaiting final read", so flip any to false to hold it back. The Insights format filters (Thought piece, Framework) were removed because no article matches them. The newsletter stays off.
- Fixed: the Work page said "4 case studies" while showing six; the count is now worked out on load.

## B. Switches: `site-gates.json`
One file controls everything still waiting on you. **Change a value, commit, push; the next build applies it.** Anything that is off is removed from the built pages (not just hidden). To review everything locally with all switches on: `npm run build && node scripts/apply-gates.mjs dist --all`.

| Switch | Controls | Now |
|---|---|---|
| `sofpulse` | SofPulse case page, Work card, logo on the client wall, sitemap | **on** (permission given 8 Dec) |
| `lightbearers` | Light Bearers case page, Work card, sitemap | **on** (permission given 8 Dec) |
| `lightbearers-ai` | the AI-integration mentions on the Light Bearers page | off (item 13) |
| `quote-grow-church`, `quote-12k-padel`, `quote-burgin-welch`, `quote-travel-with-autism`, `quote-wisdom-warehouse` | each client quote on Work and Contact; the whole quotes section shows once any one is on | Wisdom Warehouse **on** ("Jamie M.", Founder); the other four off (items 2 and 3) |
| `origin-story` | the "We sat in the seat" text on About (the photo banner stays) | off (item 9) |
| `newsletter` | the newsletter sign-up on Insights, and the newsletter lines in the privacy policy | **off at launch** (Formspree ID `myejzvkp` is already set) |
| `newsletter-cadence` | the "one piece of thinking per month" promise | off (item 20) |
| `article-vision`, `article-cultural-fit`, `article-plans`, `article-brand`, `article-nonprofits`, `article-ai` | each article page, its Insights card, its sitemap line and its "keep reading" cards | all on |
| `terms-reviewed` | removes the "draft, pending lawyer review" notice on `/terms` | off (set on after lawyer review) |
| `intensive` | the `/intensive` page. Off: every Intensive link opens the Calendly pop-up instead | off (item 31) |
| `analytics` | Vercel Web Analytics on the production build | on |
| value `calendly_url` | the Calendly link every booking button opens (blank: the old site's link) | `https://calendly.com/catalystinnovate/30min` (confirmed) |
| values `formspree_contact`, `formspree_newsletter` | the two form endpoints | contact `mzedajbl`, newsletter `myejzvkp` |
| value `response_time` | "aim to reply within ..." on Contact (item 15) | blank |
| values `contact_phone`, `contact_linkedin`, `contact_instagram` | extra contact details on Contact (item 19); no city, per the no-location rule | blank |
| values `year_grow_church`, `year_new_life` | the year shown on those case cards and pages (item 14) | blank |
| values `legal_name`, `legal_address` | registered details in the privacy policy and terms | name Catalyst Innovation Solutions; address Pretoria, Gauteng, South Africa |

## C. What I need from you now
1. **Calendly link.** On the event, add a first custom question called "What's it about?" so the pillar preselection fills it (the pop-up passes it as the first answer). If your question order differs, tell me.
2. ~~Formspree~~ Done: contact and newsletter IDs are set and both forms deliver to hello@thecatalystinnovation.com (confirmed by Carmen). Booking is Calendly only; no fallback booking form.
3. **Turn on Web Analytics** in Vercel: project, Analytics tab, Enable. I can't switch it on from here. Until it is on, each page logs one harmless failed request for the analytics script.
4. **Privacy policy:** legal name and registered address, and have it reviewed. Terms of use are not drafted (they need your jurisdiction and details).
5. Everything under "Still open" below (items 1, 2, 3, 5, 9, 12 to 16, 19, 20, 24, 31 to 41). The switches above are ready for each. Two have no switch: **item 5** (the six articles stay live as they were on the old site; tell me which to pull) and **item 24** (stock licence, nothing to build).
6. Item 44 (`/book` noindex) no longer applies: that page is removed. Your booking hours now live in Calendly.
7. **Testing on your phone:** Vercel previews are behind Vercel login, so open the preview link while signed in to Vercel on the phone, or tell me and I'll share it differently.

## 0. Quick answers (what changed with your latest batch)

- **"We work with founder-led companies."** Replaces the capacity claim on About. Done.
- **Intensive shell** is live at `/intensive` (noindex). Layout only: every section that needs your content carries a dashed "Content to come" tag. Nothing invented. The 30/60/90 split is a placeholder layout, not a structure.
- **New Life and Grow Church photos are stock.** Noted in section 3.
- **Booking hours.** Still the placeholder block in `public/book.js` until you send real hours.
- **Quotes.** Five are now on Work, lifted word for word from your PDFs (section 2). Send names and permission and I'll finalise.

## 1. Facts: checked against your PDFs

| Claim on site | PDF says | Status |
|---|---|---|
| Grow Church: 40+ campaigns, 4+ hires, multi-campus | 40+ sermon series and campaigns; 4+ full-time staff hired in under 3 months; Witbank and Middelburg campuses | Matches |
| FVLN: established 1954, rebrand | "A 70-year firm"; project dated **2025** | Card said 2026. **Changed to 2025.** |
| FVLN results | "3x applications" and "68% of graduates consider brand" | These are industry statistics in the PDF, not FVLN results. I did not use them as results. Keep it that way unless you have FVLN's own numbers |
| Indigo & Oak: $47B market | $47B is the global personalised gifting market (9.5% CAGR), not a result for the client | Card says "entering a $47B market", which is accurate. Don't phrase it as revenue. Project dated 2025 |
| New Life: 12 to 40+, 3x, culture handbook | Matches (12 to 40+ members, 3x, Worship Team Handbook) | Matches. **Year not stated in the PDF.** Card year unverified |
| Grow Church year (2023-24) | Not stated in the PDFs | Unverified |

Still open:

- **Bios and role titles.** About says "Brand Strategy & Growth" and "Operations & Leadership"; the homepage says "Growth & Brand Strategy" and "Organisational Design". Pick one wording.
- **Founder origin story** ("We sat in the seat before we built the practice"). Confirm it is the story you want told.
- **Whose work is it?** Several PDFs describe the work in the first person of the founder ("the Carmen Manual", "Carmen built..."), and the Grow Church leadership quotes name Carmen. If some of it was done in a role before Catalyst existed, the site should say "our work" only if that is how you want it positioned. Your call; I kept it as Catalyst work because the PDFs are Catalyst-branded.
- **Removed claim:** the old "3 Continents, 6+ Industries". The client list does span South Africa, USA and Jamaica; if you want it back, confirm the wording.

## 2. Content now on the site, from your PDFs

- **More marketing work (Work + Grow pages):** Travel with Autism, 12K Padel, Burgin-Welch Designs, Wisdom Warehouse, SofPulse, Light Bearers. Every figure is from the PDF: 1,000+ organic followers in 90 days and 7 collaboration invitations in 60; 50+ reel concepts; 3 platforms; 30+ reels and posts; deck launched and funding secured; 7 areas of work, 2026 to present.
- **Quotes (Work page):** Grow Church leadership (unnamed in the PDF), Enasio (12K Padel), Maridonna W (Burgin-Welch), Stephanie F (Travel with Autism), Jamie M (Wisdom Warehouse). Word for word from the PDFs.
  - Need: permission to publish each, and the exact name and role you want shown. The Grow Church quote is attributed to "Church leadership" only.
  - Quotes address "Carmen" by name. Fine for a founder-led site; flag if you'd rather have Catalyst-wide quotes.
- **SofPulse:** "funding secured" is the PDF's wording. This is an investment context, so confirm the client is comfortable with it being public and that it's accurate to say.
- **Light Bearers:** a faith-based ministry, "2026 to present". Results in the PDF are qualitative only. Confirm they're OK being named, and whether you want an AI-integration case on the site (it is a distinct selling point).
- **Not used:** Connection Therapy Clinic. You asked for it to be removed earlier and the PDFs arrived anyway. Tell me if it should come back.
- **About now carries a Track record strip** with four figures (40+ campaigns, 3x team size, 4+ hires in under three months, 1,000+ followers in 90 days), each credited to its client, and a "What the work has taught us" section using three "key insight" lines from your PDFs (spelling anglicised to "organisational"). The strip says "We work with founder-led companies in South Africa and the United States". That is what your client list shows (SA: Grow Church, FVLN, New Life; US: Travel with Autism, Wisdom Warehouse, SofPulse). Confirm you're happy with that wording.
- **Not yet built:** Light Bearers, Travel with Autism and the four marketing overviews could each get their own case page like `/work/fvln`. I'd do that once you've approved the facts above.

## 3. Photos

- **Founder photos (21):** four exported to `public/team-*.jpg` and used on About (a three-photo strip) and the Intensive shell (hero). Existing black-and-white portraits stay on the team cards.
- **Founder photo placement (awaiting your approval):** homepage Carmen is now a new photo looking at the camera. About page hero faces and team cards use different photos from the homepage (Carmen and Maryke), and the blue banner on About now has a fourth photo, of Maryke. Once approved, the old Carmen portrait and the unused stock originals can be deleted from the repo.
- **Retouch on Carmen's photos (second, stronger pass; awaiting your eye):** under-eye puffiness flattened, dark shadows lifted, and lines softened (under the eyes and at the outer corners), placed with face landmarks and kept strictly on skin, with some grain left so it does not look airbrushed. Features, expression and skin tone unchanged. Applied to all five Carmen photos in use. Your originals in Downloads are untouched; earlier versions are in git history (before-retouch `79f580e`, first light pass `d8f904e`). Say if you want it stronger or softer.
- **About hero photo swap:** Maryke's About hero photo is now the beige knit dress, outdoors by the olive tree, walking toward the camera (Maryke #3), so the hero pair no longer wear the same white blouse. The previous one (white blouse, window) is now unused.
- **These are AI-generated.** For a consultancy that sells trust, that matters. I'd suggest either a small "Illustrative images" note, or replacing them with real photos when you have them. The rest of the set is unused and available.
- **New Life Church and Grow Church case images are stock** (per you). Fine if the licence covers it; they shouldn't imply the actual congregations.
- Case-study images: FVLN is a mockup, fine if labelled as such.

## 4. Still need from you

1. **Intensive content:** who it's for, what's included, what you leave with, how the 90 days run, price or fit guidance, how many companies at a time.
2. **Booking hours** (and days off), plus a promised response time.
3. **Client permissions:** quotes, and each case study client's OK to be named (Light Bearers and SofPulse in particular).
4. **Names and roles for the quotes** and the unnamed Grow Church one.
5. **Years** for New Life and Grow Church.
6. **Before/after results** for FVLN and Indigo & Oak in the client's own numbers, if you have them.
7. **More articles** (coming), and confirmation that the six existing ones are real and approved.
8. **Real photos** of the two of you, when available, to replace the AI images.
9. **Engagement process:** a short "what happens in week one" and how long things take.
10. **Legal basics:** privacy policy and terms (POPIA, GDPR for UK/EU visitors).
11. **Decision on mailing list tool** for the newsletter.
12. **A proper share image** (1200x630) to replace the black logo SVG.
13. **One wording for each founder's role.** Articles say "Co-Founder, Growth & Brand Strategy" and "Co-Founder, Organisational Design"; About and the homepage say something different. Pick one and I'll apply it everywhere.
14. **Confirm "South Africa and the United States"** as how we describe where we work (About, Track record), or give me the wording you prefer.
15. **Images for the articles** (one per article, or a style you'd like). They currently show a pillar-coloured block with a keyword.
16. **Approval of the six articles' final text**, including author, date and read time on each. They now have their own public URLs.
18. **Contact details to show on `/contact`, if you want them:** a phone number, office or city, and social links (LinkedIn, Instagram). Yellow Panther shows offices and socials; I only show the email, because I won't invent the rest.
19. **A response time** to say on the contact page (e.g. "within one working day"). It currently promises nothing.
20. **A visual for the FVLN case study hero.** It is currently an empty dark panel waiting for an image (you said you'd provide one).
21. **A proper favicon / square brand mark** (the current one is the profile picture, unreadable at tab size).
17. **New articles, as you write them:** text, author, date, pillar (Build, Lead or Grow) and format (Article, Thought piece or Framework).

## 5. Landing to booking: what I'd add

Ordered by effect. Most are small and use content we already have.

1. **Send every "Book an intro call" button to `/book`.** Right now they open the old pop-up. One consistent path, and pre-select the pillar from the page the visitor was on (e.g. coming from `/grow` pre-selects Grow). Needs your yes.
2. **Say who it's for in the hero.** "For founder-led companies" in the first screen so the right visitors self-select and the wrong ones leave.
3. **Put proof beside the button, not three scrolls away.** A single quote and one number next to the booking CTA on Home, Work and the pillar pages. The quotes are now available.
4. **"What happens on the call" on `/book`:** length, who they'll speak to, what to bring, what they leave with. Removes the fear of a sales call. No new facts needed beyond a sentence or two from you.
5. **Real availability.** The current page sends a request; people expect to see a confirmed slot. Either Calendly's paid API or Cal.com gives instant confirmation. This is the biggest single conversion gain.
6. **Promise a response time** and send an automatic confirmation email with the time they asked for.
7. **Shorten the form.** Name, email, company, one line on what's going on. Everything else optional. Already close.
8. **Case pages end with a pre-filled booking prompt** ("Want this for your company?") that carries the case study through to the form as context.
9. **A low-commitment step for visitors not ready to book:** a short diagnostic ("Where is your company stuck: structure, leadership or growth?") that ends in an email and an invitation to book. Only worth building once Intensive content exists.
10. **Trust strip near the form:** the logo wall (already there) plus one-line credentials, directly above the booking form.
11. **Analytics events** on: book click, slot selected, request sent. Without them we can't see where people drop.
12. **Separate Formspree forms** for contact, booking and newsletter, so booking requests never sit in a mixed inbox.

## 5b. Contact page (`/contact`)

- Built after Yellow Panther's "get in touch": a big question headline, a pill-field form, a swipeable row of client quotes, a large email link and a booking prompt.
- The header's **Contact** link now goes to `/contact` on every page (it used to open the pop-up). "Book an intro call" buttons still open the pop-up, pending your decision on pointing them at `/book`.
- The form posts to the same Formspree inbox as everything else, tagged `source=contact`. Needs its own form or an email filter (section 7).
- The quotes row reuses the five quotes from Work, so the same permission and naming questions apply.
- No privacy policy link next to the form, because there is no policy yet (section 9). Add one before launch.

## 5c. Services page (`/services`)

- One page for all three legs, modelled on Yellow Panther's services page: a sticky tab pill (Build, Lead, Grow, Together), a full-colour panel per leg, and a "how the three work together" section, then the Intensive and the booking prompt.
- Each panel keeps the significant content from its pillar page: what we deliver (6), who it's for (the 4 signals, titles only), and how it works (the 5 to 6 steps, titles only). All text is pulled from the pillar pages, none rewritten.
- "How the three work together" uses your own lines: "Fix the structure. Lead better. Grow with intention." and the three "BUILD is the foundation / LEAD activates / GROW is most powerful when it follows" sentences.
- The header's Services link, every "Go to services" link and every "See the Full Framework" button now go here (that button used to point at the homepage).
- **The three pillar pages are unchanged**, still 12 sections each. They now act as deep dives behind "Explore Build / Lead / Grow". Suggested trims, awaiting your yes: drop Industries and the Why Catalyst essay into one short block, remove the repeated case cards, logo wall and Intensive band (all of which are now on Services, Work and About), and replace the "Related services" cards with a link back to Services.
- Step descriptions, signal descriptions and the Why Catalyst copy live only on the pillar pages. If you cut them there, that copy is lost, so tell me before I do.

## 5d. Header menu (slimmed)

- The header is now Services, Work, Insights, About, Contact. **Services is the only dropdown**: three rows (Build, Lead, Grow, each with one line) plus "How they work together" and "The Catalyst Intensive". Work, Insights, About and Contact are plain links to their pages.
- The mobile menu matches: Services, Work, Insights, About, Contact (it used to list Build, Lead and Grow separately).
- The old wide Services tray, the Work case cards, and the Insights and About pop-ups are no longer in the header. Their content still lives on `/services`, `/work`, `/insights` and `/about`. The old dropdown CSS is still in the files, unused.
- The dropdown also opens with the keyboard (Tab onto Services).

## 5e. Quality pass (full audit, 2026-12-08)

**What was checked:** all 21 pages at 1280, 768 and 390px (overflow, headings, alt text, link names, form labels, contrast, tap targets, tiny text), a crawl of every link, image and anchor, the anti-slop finish gate, the real `vite build` and `tsc --noEmit` (both clean), structured data, console errors, and keyboard use of the contact pop-up.

**Fixed:**
- Contact pop-up: now a proper dialog (role, name), focus moves into it on open, is trapped inside it, and returns to the button on close; every field has a label and autocomplete hint; the close button has a name.
- Every page: skip-to-content link, `<main>` landmark, named main nav, heading order fixed on Build, Lead, Grow and the Five-layer article.
- Canonical tags added to the 12 pages missing them; page titles trimmed to about 60 characters (the homepage title is now "Brand Strategy, Org Design and Leadership Consultants | Catalyst", revert if you want the longer one).
- Text: nothing under 12px any more (case studies, homepage tags, footer labels, pop-up labels), still condensed uppercase.
- Mobile tap targets: footer links, back-to-top, "Explore" links, contact email, booking "Change".
- Added `robots.txt` and `sitemap.xml` (20 pages; `/intensive` left out until it has content).

**Still open, need your call:**
1. **526 MB of unused stock originals in `public/`** (51 images, some 27 MB each). They are already on `main` and get shipped with every deploy. No page uses them. Suggest moving them out of the repo; I have not deleted anything.
2. **Case-study hero images are empty dark panels** (an image slot waiting for real visuals). Needs images from you.
3. ~~Stale files~~ **Deleted on `site-v3`** (own commit, easy to revert): `public/index.html` and the root `about.html`, `build.html`, `grow.html`, `lead.html`, `work.html`, `insights.html`. The built site is byte-identical with and without them. The old React files (`App.tsx`, `components/`, `index.tsx`, `types.ts`) are also unused by the homepage; left alone for now.
4. The contact pop-up code is copy-pasted into 20 files. Works, but any change needs 20 edits.
5. **Now tested (second pass):** see 5f below. Still not tested: real iPhone/Android hardware, VoiceOver/NVDA with a human, and a Lighthouse run on the Vercel preview (my local server has no compression or caching, so speed scores here are pessimistic).
6. The gate still warns "no empty state" (the pop-up's send form) and some off-scale radii (2 to 24px) in the older pages. Cosmetic.

## 5f. Second test pass (Safari engine, axe, Lighthouse)

- **Safari (WebKit, the real Safari engine) and iPhone emulation:** all 21 pages load with no script errors, failed requests, overflow or broken images. Hamburger, contact pop-up, Services dropdown, Services tab pill, reduced-motion all work. Safari does not Tab to links by default (Option+Tab), which is normal Safari behaviour, not a site bug.
- **Fixed from this pass:** the contact pop-up let keyboard focus escape through the booking iframe (fixed with focus sentinels, tested in WebKit and Chromium); booking calendar day buttons failed WCAG label-in-name; the mobile menu sat outside any landmark; added a favicon and Apple icon (stand-in made from your profile picture, see list item below); reserved image sizes so images can't cause layout jumps; homepage charset tag moved to the top; generic "Learn more" link on Services renamed "See the Intensive"; `/book` removed from the sitemap (it is noindex).
- **axe-core (WCAG 2.2 AA + best practice):** 0 violations on all 21 pages at desktop and phone widths.
- **Lighthouse (local server):** Accessibility 100, Best Practices 100, SEO 100 on every page except `/book` (69, because it is deliberately `noindex` until you give hours; remove the noindex and add it back to the sitemap then). Performance 56 to 92.
- **Fonts now self-hosted (done):** Bebas Neue, Barlow and Barlow Condensed (free open-licence fonts) are served from `/fonts/google/` (18 small files, 209 KB, Latin + Latin Extended only) instead of Google. The site no longer contacts Google at all, the two key fonts are preloaded, and layout shift dropped from up to 0.28 to 0 on every page. Lighthouse now: Accessibility, Best Practices, SEO 100 (except `/book`, noindex on purpose). Speed scores on my local server swing a lot between runs and have no compression, so re-test on the Vercel preview.

## 6. Booking (`/book`)

- **Availability is invented.** Mon to Fri, 09:00 to 16:00 SAST, 12 hours' notice. One config block at the top of `public/book.js`.
- **It sends a request, it does not book.** See 5.5.
- `/book` and `/intensive` are `noindex` until you're happy.

## 7. Forms and inboxes

- Contact form, booking requests and the newsletter all post to the **same Formspree form** (`mzedajbl`), tagged by a `source` field. Free plans cap submissions per month.
- **Newsletter signups only land in that inbox.** No mailing list behind it. The page promises "one piece of thinking per month", so decide if you're committing to that.

## 8. Insights

- **Each article now has its own page** (`/insights/<slug>`), with its own title, description, share link and Article structured data. The pop-up is gone. The text is exactly what was in the pop-ups.
- Confirm the six articles are real and approved: dates, read times, authors, and the full text.
- Author roles on the articles ("Co-Founder, Growth & Brand Strategy" and "Co-Founder, Organisational Design") differ from About and the homepage. Pick one wording and I'll apply it everywhere.
- Article pages show no photo or illustration, just a pillar-coloured block with a keyword. Real images per article would help once you have them.
- New articles: send the text, author, date and pillar. Adding one is a quick job, and the index, filters and "Keep reading" pick it up.

## 9. Site-wide gaps

- **No privacy policy or terms page**, though forms collect names and emails.
- **No analytics.** Vercel Web Analytics or Plausible are light options.
- **Share image** is the black logo SVG on every page.
- No `sitemap.xml`, `robots.txt` or canonical tags.
- An editorial read-through for tone and consistency (e.g. "Build" vs "BUILD") is still outstanding.

## 10. Rework candidates (design)

- Case cards and "Introducing us" on the homepage are still peach cream. Pale blue or white would match the rest.
- The header dropdown panels are older styling than the rest of the header.
- Old, unused files in the repo (root `about.html` etc., `public/index.html`) are stale. Safe to delete once you agree.
- The article pop-up and the contact pop-up are older components, next to restyle.
- Client logos on the Work page are rendered in ink; the source files are white, made for the cobalt band. If you have dark versions, send them.
- Reduced-motion and Safari/iOS testing is by code and Chrome only. Needs a pass on a real iPhone before launch.


## Update 9 Dec 2026
- Quotes ON: Enasio (Founder, 12K Padel), Maridonna W (Founder and CEO, Burgin-Welch Designs), Stephanie F (Founder and CEO, Travel with Autism). Grow Church "Church leadership" stays removed (user's earlier decision).
- Metricool tracking pixel added to every page via `values.metricool` in site-gates.json (empty = off). Privacy policy lists Metricool (gated on the same value).
