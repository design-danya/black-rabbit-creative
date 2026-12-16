# Black Rabbit Creative — site audit

Run against Danya's own skills, December 2026. Everything here is measured off the live site, not inferred from a template. Where a finding needs her eye rather than a measurement, it says so.

Yardsticks used: `visual-taste`, `visual-hierarchy`, `typography`, `optical-kerning`, `my-writing-style`, `copywriting`, `onlyness-statement`, `brand-strategy`, `user-friendly-hubs`, `platform-ready-brand-guide`, `measuring-design-effectiveness`, `working-with-clients`, `client-negotiation`, `research-strategy-direction`.

---

## Fix this first

### The contact page promises a form that does not exist

`/contact` reads **"Ready to start your next project? Fill out the form below or reach us directly."** There is no form below it. I loaded the page in a real browser and read the rendered DOM — the only form anywhere on the site is the footer newsletter signup.

Every "Start a Project" button on every page lands here. The page's own primary button also points at `/contact` — itself.

So the single conversion path on the site ends in a sentence pointing at nothing. A visitor either emails, calls, books a call, or leaves.

Two fixes, and the first one should happen today:

1. **Now:** delete the sentence. Lead with the email, the phone number and the discovery-call link, and say when she replies.
2. **Soon:** build the real form — name, email, project type, budget range, timeline, message, and "who else signs off on this?". Visible labels on every field, a `/thank-you` page so a submission is a countable URL, and a confirmation that says who replies and by when.

Until there is a form, nothing else on this list can be measured.

---

## Positioning

### There is no onlyness claim anywhere

The hero reads **"Branding and packaging for products that refuse to blend in."** Swap in any New England studio's name and it stays true. Same with the subhead. It describes the category, it does not claim a position in it.

The ingredients are already on the site, just scattered and buried:

- The brewery page already says **"No account layer, no handoff to a junior."**
- About has the MFA and Goldman Sachs 10KSB.
- GDUSA awards two years running, in two different disciplines.
- The Fortified case study has the *when*: **"She came to me with a logo she had made with AI."**

An internal onlyness statement built from those:

> Black Rabbit Creative is the only branding studio in New England where the GDUSA-awarded designer is the only person on the project, for product founders and craft breweries who have to win a shelf against national budgets, at a moment when AI has made competent-looking generic branding free.

Verify the "only" before any public use. A hero built from it:

> **Branding for products that have to win a shelf.**
> I'm Danya Pugliese. I run Black Rabbit Creative out of Portsmouth, NH. One designer on your project from strategy through guidelines — no account layer, no junior. GDUSA has awarded that work two years running.

The line that settles decisions is already written on the brand-identity page: **"One concept, not a menu."** Promote it.

### The site says "we" and argues with itself

About says **"Our approach is collaborative, transparent, and deeply detail-driven."** The brewery page says **"You Work With The Designer."** The Fortified case study uses "I" throughout and is the best writing on the site.

The agency "we" is winning on every high-traffic page, and it contradicts the one thing that differentiates her.

> You work with me the whole way. I write the strategy, draw the marks and build the guidelines, and I'm the one on the call when you have notes. Nothing goes to a junior, because there isn't one.

### "What We Believe" is three aphorisms any studio could sign

**"Design should be felt, not just seen." · "Simplicity is the hardest thing to get right." · "Your brand should hold its ground."**

None of these decides anything. Her real rules are already written elsewhere on her own site:

> **One concept, not a menu.** I don't hand you four directions and let you pick. I build the one the strategy points to, as three marks at real size, so you're judging a decision instead of a mood board.
>
> **No generic work.** If a competitor could run the same logo with their name under it, it isn't finished.
>
> **The guide is written for your printer, not for me.** Twenty-two pages someone can actually use at eleven at night, plus a four-page sheet for the vendor who won't read twenty-two.

---

## Money, scope and qualification

### No price appears anywhere

Both brand-identity packages say **"Investment: Quoted per project."** Logo design names no price at all. The pages state weeks, deliverables, page counts and revision counts — then go vague at the one number a prospect is scanning for.

Her own `client-negotiation` rule: *name the full price first, because the discount is invisible without the anchor.* Hiding it means the first number a prospect ever sees arrives in a proposal with nothing to anchor against, which is exactly when they push.

> **Investment:** Comprehensive from $10,000. Streamlined from $5,250. Logo Only from $2,250. Quoted per project after the discovery call, and the number in your proposal is the number you pay.

### Nothing pre-disqualifies anyone

`/contact` invites every enquiry equally — no budget floor, no fit criteria, no response time. The $400 marketplace buyer and the right client get the identical invitation, and fit gets tested on her time instead of before it.

Add a short block above the form: who it's for (product businesses already selling, from $2,250), who it isn't (pre-revenue, two-week turnarounds, anyone wanting concepts to pick from before a strategy), and a stated response time. Make budget range and timeline required fields.

### Revision counts contradict each other on three pages

- Brand identity: **"8 rounds of revisions"** / **"6 rounds of revisions"**
- Logo design: **"2 revision rounds included"**
- FAQ #25: *"We typically include 2 rounds of revisions per stage."*

None matches her standing rule — two at direction stage, eight at presentation stage, further rounds at $135/hr. A flat "8 rounds" lets a client spend all eight relitigating direction, which is the exact thing the split exists to prevent. The hourly rate appears nowhere.

> Two revision rounds at direction stage, eight at presentation stage. Choosing a direction is not a revision. Further rounds $135/hr, quoted before starting.

### Timelines conflict, and the shorter one is quotable against her

Brand identity says **12 weeks** and **6 weeks**. FAQ #23 says **4 to 8 weeks**. The brewery page says **4 to 8 weeks**. A prospect holding the 4–8 line wins that argument.

Make the package pages the only source. Rewrite the FAQ and brewery line to "6 to 12 weeks depending on package," and state the dependency: *assumes one consolidated response within three working days per round.*

### Nothing says what the client must supply

The brand-identity page literally displays the question **"What do I need to prepare before we start?"** with no answer rendered. Same with **"How is pricing determined?"**

The brewery page is the one place this is done right — *"Send us your requirements or your last approved label and we will design to them."*

Answer both. Keep the list to what only the client can give: every mark and label in circulation, access to the live site and socials, three customer reviews in customers' own words, and the names of everyone who approves. Then say she drafts mission, vision and values from the discovery call and they correct her — true to the method, and the strongest advisor signal available.

### The approval chain is set nowhere

41 FAQ questions and none of them asks who else approves. Her own note: *the unnamed stakeholder who appears in week nine is the single largest cause of rework in this studio's history.*

Four lines on each package page: one consolidated response per round from one named person; everyone who approves named at kickoff; three working days per review; written approval only.

### The FAQ sells services the site has no path to

FAQ answers yes to website design, UX/UI and SEO. `/services` lists five services and none of them is web. The footer lists the same five. There is no `/services/web-design`.

This is also the clearest pair-of-hands signal on the site, sitting on the page Google sends people to. Either add it as a real sixth service, or replace those four answers with one advisor-framed line:

> Do you do websites? Not as a standalone. I produce the brand system and the web specification your developer builds to.

### Availability reads as unlimited

Every CTA is an always-open door. A dated line beside the primary CTA — "Booking February starts, one slot left" — costs nothing and turns "Start a Project" from a door into a date. Only if she'll keep it current.

---

## Craft

### The hare in the hero is invisible

The homepage hero illustration carries `mix-blend-lighten` over a pure black background, which knocks the artwork's black mass out entirely — only the fine white fur lines survive. Under a grayscale blur test the hare is a ghost; "DISTINCT / DESIGN" is the only thing that registers.

The mark the studio is named for does not survive the squint test on its own homepage.

Drop `mix-blend-lighten`. Either put the solid black silhouette on paper stock, or invert it to a white silhouette with black interior line.

There is also a 1205px violet radial gradient behind it at `blur(64px)`. Her own rule: *no gradients, no effects, no glow — depth comes from contrast and layering, not filters.* Delete it; it is also what makes the hare's ground inconsistent.

### There is no type ladder

Section h2s run at nine different sizes across the site: 30, 35.2, 38.4, 41.6, 44.8, 48, 56, 60, 64px. H1 runs at six sizes across six pages.

Some pairs can only read as error: **30px and 30.12px on the same page**, **15px and 15.06px**, **35.2px and 36px**. The brand-identity page uses sixteen distinct sizes, seven of them exactly once.

Her rule: *lock the scale, pick a ratio, never use a size that isn't on the ladder.* Pick one ratio, collapse to four display steps — H1, section H2, sub-H3, eyebrow — and delete the fluid `clamp()` values producing 90.36 / 105.42 / 30.12 / 15.06.

### The accent is used 24–35 times per page

Violet `#7C5FE6` appears on 30 elements on the homepage, 35 on brand-identity, 25 on about. Her rule is *one accent moment per page.*

Underneath it is a tic: the last word of nearly every heading is violet with a terminal period — "WHAT WE DO." / "A COMPLETE SYSTEM." / "HOW WE GET THERE." / "COMMON QUESTIONS." / "LET'S WORK TOGETHER." Five times on one page, a device stops being emphasis and becomes wallpaper.

Spend the violet once per page, on the thing that page exists to say. Keep the last-word device in the hero only.

### Two different violets, plus a stray blue

`#7C5FE6` everywhere, except `/work`, which uses `#5B3FD6` for project tags — and three of those tags render `#1058CF`, a blue (Kapiloff, Cheshire Children's Museum, Keene Pride). The colour doesn't track category; "BRANDING" appears in both. It looks like a copy-paste slip.

One violet token, defined once. Fix the three blue tags.

### "BY" in the hero collapses in grayscale

Hero H1: "DISTINCT" and "DESIGN" white, **"BY" violet** — same size, same weight, same tracking. Hue is the only difference. Desaturated, it reads as a hole punched in the middle of the lockup.

Her rule: *never carry hierarchy on hue alone.* It's also spent on the line's only function word. A three-word stack that strong doesn't need an accent at all.

### "TOGETHER." changes four things at once

The global CTA sets "LET'S WORK" in Poppins 900 white roman and "TOGETHER." in Poppins 300 violet italic. The emphasised word ends up physically thinner and lighter than the words it is meant to outrank, so it recedes.

Pick one change, and make it the same on all seven pages.

### Body copy runs up to 148 characters per line

About is the worst: paragraphs at 16px in a 1152px column measure **148, 139 and 118 characters per line**. Homepage philosophy runs 92–98. The Fortified case study runs 91–103. Her rule is 45–75.

These are capped by a container, not a measure, so they don't improve on a wider screen. Cap body columns at roughly 620–680px at 16px.

### Headings start with function words

"WHAT WE DO." / "HOW WE GET THERE." / "A BRAND IS MORE THAN A LOGO" / "NOT EVERY LOGO WORKS THE SAME WAY."

Run her own first-two-words test on brand-identity and only three of nine headings carry meaning. "BLENDING IN COSTS MORE THAN BRANDING DOES." front-loads perfectly and is the model.

---

## Structure and findability

### No navigation in the served markup

The header contains only a skip link and the logo. The full nav exists **only in the footer**. There is no search box anywhere. WCAG 2.4.5 expects more than one way to reach a page; right now there is arguably less than one.

(Worth a rendered check on whether a JS hamburger injects a header nav — but the served markup is what a crawler and a no-JS visitor get.)

### The FAQ's 44 questions are not headings

Eleven h2 category headings, and every question under them — "How much does branding cost?", "Do I get the source files?" — is plain body text with no heading level and no id. So no question has a shareable link, and reading the headings alone tells you there are eleven topics, not one answer.

Make each question an h3 with a stable id, add an "On this page" list, and link the answers from the service pages they belong to. Keeping the answers visible rather than collapsed is correct — don't change that.

### Five identical "Learn more" links on /services

Five different destinations, same link text. A screen-reader user pulling the link list hears "Learn more" five times. The logo-design page already does this right — *"See a Logo Case Study — Monadnock Berries."*

### Section labels aren't headings

"What We Believe", "Studio Snapshot", "Looking Ahead" on About; "Major Awards", "Recent Press Coverage" on Press & Awards; "Studio Philosophy", "Portfolio" on the homepage — all plain text. Their contents are h3s, so those h3s attach to the wrong parent.

The eyebrow-above-headline styling is good. It just needs to carry the semantics too.

### /services/logo-design skips a heading level

h1 → **h3** → h2. The brewery page gets this right, so it's a one-page regression.

### Press & Awards lists seven awards twice

Seven entries appear in both "Major Awards" and "Professional Recognition". All six press items are plain text with no URL. An award listed twice under two category names reads as padding and undercuts the credential.

One chronological table with a Type column, no entry twice, every press item linked.

### No privacy policy, no accessibility statement, and the newsletter field has no visible label

None of the three appear in any footer. Placeholder text is not a label.

---

## Measurement

Nothing on the site would let her tell whether it is working.

Every conversion route leaves no trace: mailto, tel, an external scheduling URL, an external review link. No form submission, so no success event. No distinct confirmation page. Every page uses the same CTA to the same destination, so she cannot tell which page produced an enquiry. The "9 reviews / 5.0" on the homepage is hard-coded content, not a tracked figure.

Agree three to five measures now, with today as the baseline:

1. Form submissions by referring page (once the form exists)
2. mailto and tel click events
3. Discovery-call bookings, tagged by source
4. Service page → contact rate
5. One `/thank-you` page so a submission is a countable URL

Her own rule: *take the baseline before you change anything.* If any of these fixes ship first, the baseline is gone.

---

## What to leave alone

**Typography discipline.** One family — Poppins — with real range, no second family creeping in, no faked obliques. Every all-caps setting is tracked and **every lowercase setting has `letter-spacing: normal`**, across all seven pages, with no slips. Corners are square. No drop shadows.

**The Fortified Motherhood case study** keeps Black Rabbit's violet entirely out of the client's work — dusty blue and deep pomegranate only, with violet appearing after the case study ends. That restraint is exactly right.

**Every page has exactly one h1**, written for that page's purpose in the brand's own voice, with a skip link ahead of it.

**The best writing on the site is already hers:** the brewery page's *"A cooler door is a wall of noise"* and the three-distances argument; the Fortified study's *"She came to me with a logo she had made with AI"*; and the hard process specifics — week-by-week stages, revision counts, *"a signature alone doesn't hold a slot."* That is the standard the rest of the site should be rewritten up to.

---

## Still unverified

- Colour contrast — not measured anywhere.
- Whether the nine logo-type tabs are a real `tablist` with keyboard support.
- Whether the seven `/work` filters cue their selected state with more than colour.
- Focus visibility, target size, the 320px layout, 200%/400% zoom.
- Whether a header nav appears once JS runs.
- Optical kerning of the tracked caps — the K–E, A–V and L–T pairs in "BLACK RABBIT CREATIVE" need the blur and upside-down tests at actual size.

Nothing here should be called accessible until the keyboard and screen-reader passes have actually been run.
