# Catalyst site v3: open items

Branch: `site-v3` (not merged, live site untouched). Written after the About / Work / Insights / Book build-out.
"Need from you" means I can't supply it without inventing it. "Rework" means it exists but should change.

## 1. Facts to confirm (I kept your wording; I can't verify any of it)

| Where | Claim | Question |
|---|---|---|
| Work cards, case pages | Grow Church: 40+ campaigns, 4+ staff hired, multi-campus | Accurate? Client OK with it being public? |
| Work cards | FVLN: established 1954, Limpopo, full rebrand | Same |
| Work cards | Indigo & Oak: entering a $47B market | Source for the figure? |
| Work cards | New Life Church: team 12 to 40+, 3x growth, 1 culture handbook | Same |
| Work cards | Dates 2023-24, 2026, 2025, 2024 | Correct years? |
| About | Both bios (Carmen built and scaled a brand "through multiple markets"; Maryke "years inside fast-scaling businesses") | Still accurate and approved? Roles: About says "Brand Strategy & Growth" and "Operations & Leadership", homepage says "Growth & Brand Strategy" and "Organisational Design". Pick one wording |
| About | "We sat in the seat before we built the practice" and the founder origin story | Confirm it's the story you want told |
| About CTA | "We work with a small number of founder-led businesses at any given time" | A capacity claim. True? |
| Work hero (removed) | The old page said "3 Continents, 6+ Industries" | I removed it because I couldn't back it. If true, give me the list and I'll put it back |

## 2. Content we don't have yet (never invented, so absent)

- **Testimonials / client quotes.** Yellow Panther-style pages lean on these. Need real quotes, the person's name and role, and permission.
- **Real results per case.** The stats above are all we have. A before/after line per case would make the cards much stronger.
- **Team or workspace photography.** Only the two portraits exist. A photo of the two of you working would lift About and the homepage.
- **How an engagement runs.** A short process (what happens in week 1, what the client gets, how long) and any price guidance. Nothing on the site says this yet.
- **The Catalyst Intensive.** Currently a band that opens the booking form. It deserves a page: what's in the 90 days, who it's for, what it costs or how to qualify.
- **More case studies and articles.** Four cases and six articles read thin on an index page. Aim for 6+ cases and 10+ articles before launch, or soften the index language.
- **Case-study images.** Confirm the Grow Church and New Life Church photos are licensed or the client's own. FVLN is a mockup, fine if labelled as such.
- **Client logos.** 16 shown. Confirm each client has agreed to appear. (Connection Therapy was removed at your request.)

## 3. Booking (`/book`)

- **Availability is invented.** Mon to Fri, 09:00 to 16:00 SAST, 12 hours' notice. Give me your real hours (and any days off). One config block at the top of `public/book.js`.
- **It sends a request, it does not book.** Calendly has no public free-slot feed. Options: (a) keep as a request form; (b) Calendly API plan so slots are real; (c) move to Cal.com. Your call.
- **Response promise.** The confirmation says "We'll confirm by email". Decide a real turnaround and say it (e.g. "within one working day").
- **The site's "Book an intro call" buttons still open the old pop-up**, not `/book`. Say the word and I'll point them all at `/book` with the pillar pre-selected.
- `/book` is `noindex` until you're happy.

## 4. Forms and inboxes

- Contact form, booking requests and the newsletter all post to the **same Formspree form** (`mzedajbl`). They arrive mixed in one inbox, tagged by a `source` field. Better: separate forms or at least separate email filters. Free Formspree plans also cap submissions per month.
- **Newsletter signups only land in that inbox.** There is no mailing list behind it. Pick a tool (Mailchimp, Beehiiv, Buttondown, MailerLite) and I'll connect it. The page promises "one piece of thinking per month", so decide if you're committing to that.

## 5. Insights

- Confirm the six articles are real and approved: dates (e.g. "May 2026"), read times, authors, and the full text in each pop-up.
- Articles open in a pop-up, so none has its own URL. For search and sharing, each should be its own page. Worth doing once there are more of them.

## 6. Site-wide gaps

- **No privacy policy or terms page**, though forms collect names and emails. You'll want a privacy policy (POPIA, and GDPR for UK/EU visitors) before launch, plus a cookie notice if analytics is added.
- **No analytics.** Add something light (Vercel Web Analytics, Plausible) so we can see which pages and buttons work.
- **Social share image is the black logo SVG** on every page. Needs a proper 1200x630 image, ideally one per page.
- No `sitemap.xml`, `robots.txt` or canonical tags.
- The three marketing pages share one case/article copy style, but headlines on service pages and case pages haven't had an editorial pass. Worth a read-through for tone and consistency (e.g. "Build" vs "BUILD").

## 7. Rework candidates (design)

- Case cards and "Introducing us" on the homepage are still peach cream. Pale blue or white would match the rest.
- The header dropdown panels are older styling than the rest of the header.
- Old, unused files in the repo (root `about.html` etc., `public/index.html`) are stale and confusing. Safe to delete once you agree.
- The article pop-up on Insights and the contact pop-up are older components. They work, but are the next to restyle.
- Reduced-motion and Safari/iOS testing is by code and Chrome only. Needs a pass on a real iPhone before launch.
