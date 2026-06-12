# kochaver.com — Content You Need to Provide

**The Journal redesign · June 2026.** The site is fully built to the end vision; every slot below
is currently filled with my best draft from what I know. Drafted content reads plausibly but
**you are the only source of truth** — work through this list top to bottom and the site goes
from "designed" to "yours."

Priority key: 🔴 blocks credibility · 🟡 strongly improves the page · ⚪ nice to have

---

## 1 · The Six Figures (hand-drawn sketches) 🔴

The figure slot on every evidence page currently shows a hatched "SKETCH IN PRODUCTION"
placeholder (the homepage masthead gains its FIG. 01 slot the moment the drawing exists).
These are the single highest-impact content items on the site.

| Figure | Drawing | Used on |
|---|---|---|
| FIG. 01 | **The Integration Gap** — two diverging curves: AI capability racing up, adoption lagging under it. The space between, labeled "the work." | Homepage masthead · The Journal entry |
| FIG. 02 | **The Habit Loop** — Family Agent: where the AI helps, where it must not. | /evidence/family-agent |
| FIG. 03 | **The Fleet** — Jydo: thousands of devices, before/after one operational layer. | /evidence/jydo |
| FIG. 04 | **The Delivery Workflow** — Blacktee: friction marked, then removed. | /evidence/blacktee |
| FIG. 05 | **The Estate** — Avidex: before and after standardization. | /evidence/avidex |
| FIG. 06 | **A Designer's Day** — Patina: friction points, before and after. | /evidence/patina |

**Specs (all six):** black pen or pencil on white · consistent line weight · **no lettering inside
the drawing** (captions are set by the site in mono) · landscape, roughly 3:2 · scan or photograph
flat at high resolution. I'll process them to ink-on-paper duotone so they sit as one family.
Rough is right — drafting table, not Figma.

---

## 2 · Evidence Entry Facts (verify my drafts) 🔴

I drafted all six case entries (`src/lib/evidence.ts`) from your public copy. Every field below
needs your eyes — especially the ones I had to infer:

### 001 Jydo — `/evidence/jydo`
- [ ] **Role** — I wrote "Integration lead." What was your actual title/role?
- [ ] **Scale claim** — "1,000s of devices" — is the number right? A real number ("4,200 rooms") is 10× stronger.
- [ ] **The Work paragraph** — did I describe what you actually did?
- [ ] Years there (the right column shows domain now; periods can be added once you confirm them).

### 002 Blacktee — `/evidence/blacktee`
- [ ] **Role** — I wrote "Builder & operator." Correct?
- [ ] **The story** — "internal delivery tools became the product." Is that the right arc? What was the product?
- [ ] **Outcome line** — "Tools built for us — turned into the product." Better version welcome.

### 003 Avidex — `/evidence/avidex`
- [ ] **Role** — "Integration lead" (from the design mock). Actual title?
- [ ] **"1,000s of rooms"** — verify or replace with a real number.

### 004 Family Agent — `/evidence/family-agent`
- [ ] Mostly your own words already. Confirm the outcome line: "Good habits — not outsourced homework."

### 005 Patina — `/evidence/patina`
- [ ] **Role** — I wrote "Founder & builder." How do you want Patina attributed?
- [ ] Anything shippped/measurable yet worth claiming?

### 006 Kochaver.com — `/evidence/the-journal`
- [ ] Placeholder sixth entry (the site itself). Keep, or swap when something stronger exists
      (e.g., the MIT certification *work* could become an entry if it produces an artifact).

---

## 3 · The Practice (§03) — your voice check 🟡

Per your call, this reads as **method, not offers** (no public availability while you're at
Starbucks). Current copy frames three phases: **Assess / Pilot / Embed**.

- [ ] Read `src/components/portfolio/journal/PracticeSection.tsx` copy out loud — is this how
      you'd describe how you work?
- [ ] When you ARE ready to take engagements: tell me, and we flip this section back to offers
      and restore the availability indicator (it's one CMS-able flag away).

---

## 4 · The Writing (§04) — backfill the essays 🟡

The system is built for journal-article essays: abstract → drop-cap body → end mark.
Right now only 2 posts exist in Payload.

- [ ] **Full text of the LinkedIn flagship** ("Why the Hardest Part of AI Isn't the AI") into the
      Payload post body — the detail page currently renders whatever is in the CMS.
- [ ] **Abstract for every essay** — the `excerpt` field renders as the bordered ABSTRACT box.
      40 words, written for a skimming VP.
- [ ] **The "Artificial Integration" post** has no excerpt → no abstract box. Add one.
- [ ] New essays: aim for one per month-ish. The design promises a cadence (this was the
      trade-off flagged in Round 1 for the Manifesto direction).
- [ ] ⚪ Future: margin notes + footnotes are designed (see Round 2 deck, mock C) but need CMS
      fields. Tell me when you have an essay that wants them and I'll add the fields.

---

## 5 · CMS Copy Fixes (in Payload admin) 🟡

- [ ] **`heroSubtext`** still says "a decade… with intention, not just ambition" (old hero copy).
      Rewrite for the adoption audience or adopt my draft: *"Everyone's talking about Artificial
      Intelligence. I help organizations do the harder thing — integrate it into how people
      actually work, so teams get more capable, not more dependent."* Once updated, I re-wire the
      masthead to read from the CMS.
- [ ] **Decade inconsistency** — anywhere "a decade" or "two decade" survives in CMS content,
      standardize on "twenty years" (and fix the typo).
- [ ] **GitHub link** — CMS social links had GitHub as "Coming soon / #" at one point. Confirm
      the handle (site currently shows "Kodeman").

---

## 6 · Credentials 🟡

- [ ] **MIT AI adoption certification** — when completed, send me the exact credential name and
      issuer. It goes in the masthead credibility strip (it's a credential, not an evidence
      entry). Until it's earned, it's nowhere on the site — by design.
- [ ] Any other credentials/certs worth a strip mention? (CTS, PMP, vendor certs from the AV
      years — only if they mean something to an IT/facilities buyer.)

---

## 7 · Nice to Have ⚪

- [ ] **Real periods for career entries** (e.g., "2014–2019") for the evidence meta rows.
- [ ] **A portrait** — the journal could carry one small, well-made photo in §05/colophon.
      Optional; the site works without it.
- [ ] **OG image** — a paper-and-ink share card with "Artificial Integration." I can generate
      this from the design system once you approve the homepage.
- [ ] **Essay numbering lock** — numbers currently follow newest-first order and will shift as
      you publish. Once you have 4+ essays, we lock N.01 to the chronological first.

---

## What happens next

1. You verify §2 facts (quick — mostly checkboxes and titles).
2. You draw FIG. 01 first — it unblocks the homepage masthead slot.
3. I drop figures in as they arrive, wire `heroSubtext` once rewritten, and we push the branch
   for a Vercel preview.
