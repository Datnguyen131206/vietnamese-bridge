# Vietnamese Bridge Edmonton — Design System

**Vietnamese Bridge Edmonton** is a hilltop event venue on Township Road 552 in Sturgeon County, twenty-two
minutes from downtown Edmonton, Alberta. It rents one property to one client per day: an
11,000 sq ft ridge lawn and a heated 6,000 sq ft glasshouse that doubles as the rain plan.

> **Tagline** — *Open vendors. Rain-proof. Yours for the day.*
> **One line** — Edmonton's hilltop venue: bring your own caterer, and never worry about rain.

Four service lines share one site, one voice and one visual system:

| Line | Name | Accent | Sells |
|---|---|---|---|
| A | Weddings | `--line-a` sky-300 | Full-day exclusive use, ceremony outdoors, dinner under glass |
| B | Glamping | `--line-b` green | Ten bell tents on the treeline for overnight guests |
| C | Photoshoots | `--line-c` ember-300 | Two-hour weekday golden-hour blocks |
| D | Corporate | `--line-d` sky-700 | Off-sites and year-end parties; 60 kW backup power |

Everything is bilingual-plus: **EN / FR / ZH / VI** is a hard requirement, not a phase two.

---

## Sources

This system was built from a single written brief supplied by the client:

- `uploads/03-DESIGN-SYSTEM.md` — "DESIGN SYSTEM · Vietnamese Bridge Edmonton · Edmonton, AB", v1.2,
  dated 05/08/2026, written in Vietnamese. It contains the full colour reasoning, contrast
  measurements, type argument, component inventory (§5), accessibility targets (§6),
  performance budget (§7), the anti-slop checklist (§8) and a token→CSS map (§9).

The brief references four companion files that were **not** provided. If you have them,
they are the next best source of truth and may override this system:

- `02-KE-HOACH-KINH-DOANH-BAN-TAM-THOI.md` — business plan (personas, revenue model)
- `03b-design-tokens.json` — the machine-readable token export
- `03c-COMPONENT-AUDIT-VA-REDESIGN.md` — the v1.1 audit with full contrast tables
- `05-landing-page.html` — the brief calls this the live `:root` of record

No Figma file, GitHub repo or codebase was provided. **No photography, logo file or icon
binaries were provided either** — see *Brand assets* below.

### How three document versions were reconciled

The brief carries v1.0 reasoning with v1.1 and v1.2 overrides stacked on top. Where they
conflict, **the later version wins** and this system implements the later version:

| Decision | v1.0 said | Shipped here | Why |
|---|---|---|---|
| Heading font | Fraunces (serif) | **Newsreader** (v1.3, serif) | v1.1 chose a display sans against serif saturation; v1.3 reverses it — the brief moved from commercial venue to community society, where a serif reads as long-established rather than templated |
| Neutral ramp | warm `stone` | **cool `n`** (v1.1) | Warmth now comes from golden-hour photography, not from UI colour |
| Warm accent | `ember` as a UI accent | **retired** (v1.1) — kept only as the Photoshoots line marker and the peak-season cell wash | Seven accents on one page broke colour consistency |
| Overlay | flat 52% scrim | **gradient reaching ≥88% behind the text band, or an opaque plate** (v1.1) | v1.0 miscalculated: 52% over snow measures 1.90:1, a hard AA failure |
| Component border | `stone-300` (1.58:1) | **`--border-strong` = n-500** (v1.1) | WCAG requires 3:1 for component boundaries |
| Radius | everything flat | **four tiers: pill / 20px / flat / arc** (v2.0) | Consistency means a written law obeyed everywhere, not universal squareness |
| Display scale | 80px cap, weight 500 | **112px cap, weight 400, leading 0.94** (v2.0) | The headline is the page's only loud element; everything else stays quiet |
| Composition | grid rows | **one arc, one float, one giant headline** (v2.0) | A named, repeatable move beats a fresh layout per page |

v1.2 also lifted structure — not colour — from a salon reference board: the pill button
with a trailing badge disc, the media disc, in-card vertical dividers, the pill trust bar
overlapping the hero, the corner card badge, chunky 56px controls and 0.24em eyebrows.

---

## CONTENT FUNDAMENTALS

**The brand sells facts.** Every claim on this site is a number, a measurement or a policy.
That is the whole voice. If a sentence could appear on any other venue's website, it is wrong.

**Person and address.** First person plural for the venue (*we hold a date ten days*),
second person for the reader (*you bring whichever caterer you want*). Never "our couples",
never third-person corporate (*Vietnamese Bridge Edmonton offers…*) outside legal copy.

**Casing.** Sentence case for headings and buttons. Uppercase only for eyebrows, badges,
form labels and table headers — always with tracking (`--tr-label` .08em, `--tr-eyebrow`
.24em). No Title Case Headlines. No ALL CAPS sentences.

**Tone.** Plain, specific, faintly dry. It tells you the bad news first because the bad news
is what builds trust: *"Above 160 guests, the rain plan is standing-room only."*
*"Amplified sound ends at 1 AM — county bylaw, not our rule."*

**Numbers over adjectives.** 22 min · 6,000 sq ft · 160 seated / 250 standing · 100 stalls ·
60 kW backup · 10:08 PM sunset on June 21 · −30 °C. A stat block replaces a feature row.

**Copy that is banned.** "Unforgettable moments", "your dream day", "magical", "nestled",
"stunning", "elevate", "curated", "let us bring your vision to life", exclamation marks in
body copy, and any sentence with no verifiable content.

**Examples of the voice:**

| Instead of | Write |
|---|---|
| "A stunning venue for your dream day" | "One wedding a day, from 8 AM to 1 AM." |
| "Flexible catering options available" | "Any licensed caterer. No kitchen fee, no percentage." |
| "Weather-proof celebrations" | "The rain plan is the same room. Nothing moves." |
| "Contact us for pricing" | "$6,400–$9,800 +GST depending on season and day." |
| "Conveniently located" | "22 minutes from downtown Edmonton." |

**Prices are always visible.** Service cards show "from $X". The pricing page publishes the
whole season × day matrix. Nothing is gated behind a form.

**Emoji: never.** Not in UI, not in copy, not in the newsletter. The system's small glyphs
(→ ▶ ✦ + − ✓ ✕ ○ ◑ ●) are typography, not emoji, and each has one fixed job.

**Multilingual discipline.** French runs 15–20% longer than English, Chinese ~40% shorter.
Copy is written short enough that French still fits a two-line headline. Language names are
always written in their own language — never flags, because a flag names a country.

**Alt text** describes the photograph honestly and never carries keywords. Decorative images
take `alt=""`.

---

## VISUAL FOUNDATIONS

### Palette
Cool, high, northern. **60% neutral · 25% ink · 10% sky · under 5% warm.** Sky (`#0B6E99`
for action, a 10-step ramp from `#F2FBFF` to `#0A2E3D`) is the *only* brand accent — chosen
because the product is literally the sky, because sky-blue is the complement of green grass
and golden-hour light, and because it is the only one of the three candidate palettes that
survives an Edmonton winter photo. Neutrals are cool (`--n-*`); all warmth in the finished
page arrives through photography. Text is `--ink` `#14202B`, a near-black tinted toward the
sky hue, at 16.52:1 on white.

### Type (v1.3 — serif display)
Three families, all variable, all verified to carry the `vietnamese` subset.
**Newsreader** for display and headings (`opsz` 6–72, weights 200–800, with a **drawn
italic**) — a serif reads as *established and trustworthy*, which is what a community
society needs. **Plus Jakarta Sans** for body and UI, unchanged. **Bricolage Grotesque**
survives in exactly one place, the wordmark, loaded as a ~3 KB `?text=` subset.
Emphasis inside a headline is now real italic in `--sky-700`, never a second family, never
a script face, never the old `wdth` trick (Newsreader has no width axis).
Weight runs **inverse to size**: display and h1 400, h2 500, h3 600 — 400 at 76px reads
refined, 400 at 20px reads weak. Every display line holds `line-height` ≥ **1.08**, because
Vietnamese stacks two marks (ế ữ ộ ằ) and serif marks sit higher than a grotesque's.
Body is **17px**, not 16, because the brief's primary persona reads the site alongside older
parents. Weight 300 is never used for body. Measure caps at 68ch.
**Numerals split by job:** editorial figures (stats, prices, spec numbers) are serif;
functional figures (calculator, totals, step counters, calendar days) are sans + `tabular-nums`,
so a number someone is about to make a financial decision on looks like arithmetic, not a poster.

### Spacing and layout
4px base, `--s-1` (4) through `--s-10` (128). Sections breathe:
`padding-block: clamp(--s-8, 8vw, --s-9)`. Container 1120px, wide 1400px, prose 68ch,
gutter `clamp(1.25rem, 5vw, 3rem)`. 12 columns at ≥1024px, 6 at 768, 1 below.
**Sections are separated by alternating background tone, never by a horizontal rule.**

### Backgrounds
No gradients as decoration, no patterns, no textures, no glassmorphism, no illustration.
Four band tones only: `default` (n-50), `alt` (n-100), `sky` (sky-100), `dark` (sky-800).
Full-bleed photography carries heroes and section transitions; gradients exist only as
overlay scrims over images.

### Imagery
Real photographs of this property, only. No stock, no 3D renders, no AI imagery. The colour
vibe is cool daylight and warm golden hour in the same set — grass green, sky blue, low
warm sun, and white winter. No filters, no grain, no black-and-white. Every frame locks one
of six ratio tokens (`--ar-hero | wide | square | portrait | tall | pano`) as the primary
CLS defence; `--ar-hero` flips from 16/9 to 4/5 below 768px. Photographers and decor suppliers
are credited in the caption.

### Overlays — the most important rule in the system
Text over an image **always** has an overlay. Three gradient scrims (bottom, side, full),
each reaching ≥88% opacity behind the text band, plus an opaque `plate`
(`rgba(248,250,251,.96)`, ink text) that is **mandatory for snow and white-sky frames**
where no dark scrim can reach AA. Text on a dark scrim is pure white.

### Composition — the v2.0 laws

Three structural moves carry the whole system. Every page is built from them.

**1 · The arc.** One swept edge, on a photograph, always. `ArcMedia` is the only
sanctioned application: five direction tokens (`--r-arc-soft | leaf | left | right | top`)
plus `--r-hero-arc` for the split hero. A card, a band, a table or any text container never
takes an arc — information stays square, softness belongs to actions and to the image edge.

**2 · The float.** Exactly ONE card may break into the edge of ONE media block
(`FloatStack`). Offsets come from `--float-sm | md | lg`, never freehand, and the card
carries a tool or a fact — never body prose. It hangs INTO the photograph, never out into
the page margin, wears `--sh-float` so it reads as detached from a busy image, and unhooks
to sit under the media below 860px. Two floats in one composition is clutter, not confidence.

**3 · The giant headline.** `DisplayHeadline` runs to 112px at `--lh-display` 1.08 and
`--tr-display` −0.016em, weight 400, with exactly one word set in **Newsreader italic**
in `--sky-700`. Nothing else shares that band. Never a second family, never a script face —
the italic is drawn, not slanted, and it is the only emphasis device allowed.

Supporting all three: **air**. `--section-y` is now `clamp(96px, 11vw, 192px)`. If a
section feels crowded, the fix is space, not a smaller type size.

### Corners — four tiers, one law
**INTERACTIVE → `--r-pill` 999px** (button, chip, input, select, tag, icon disc, burger,
badge). **CONTAINER → `--r-card` 20px** (card, plate, bento, gridded image, map, callout).
**STRUCTURAL → `--r-flat` 0** (hero, full-bleed band, data table). **ARC → `--r-arc-*`**
(photographs only — see *Composition* above). One documented
exception: `--r-grip` 2px on the comparison-slider handle. No hardcoded radii anywhere. Softness is
reserved for actions and for that one sweeping edge; information stays square.

### Cards
White surface, 1px `--n-200` hairline, 20px radius, `--sh-sm` at rest, `--s-5` padding.
Reach for a card only when elevation expresses real hierarchy — otherwise group with
whitespace or a hairline. A card may hang a 44px `--ink` disc badge off its top edge to say
"this is a tool, not prose" (used on the estimate calculator).

### Shadows
Four steps, all tinted with `rgba(20,32,43,…)` — never pure black, which reads as dirty grey.
`--sh-xs` inputs, `--sh-sm` cards at rest, `--sh-md` hover and dropdowns, `--sh-lg` modals,
`--sh-float` for a card hanging off a photograph (the only step deeper than lg),
plus `--sh-sticky` which throws upward for the mobile bar. No inner shadows anywhere.

### Borders
Hairline `--border` (n-200) for dividers and zebra edges; `--border-strong` (n-500, 1.5px)
for anything interactive, so component boundaries clear 3:1. Buttons and inputs use 1.5px.

### Motion
140ms hover, 240ms card lift and accordion, 420ms modal and lightbox.
`--e-out cubic-bezier(.22,.61,.36,1)` by default, `--e-in-out` for modals. Only `transform`
and `opacity` animate. **No fade-in-on-scroll on text** — it slows reading and is the
clearest tell of machine-made design. `prefers-reduced-motion` kills everything but the
focus ring.

### States
**Hover** — primary button darkens sky-600 → sky-700 and its badge slides 3px right; cards
lift `translateY(-2px)` and go sh-sm → sh-md; the media disc scales 1.06; links thicken
their underline to 2px. **Press** — colour only, no shrink. **Focus** — a 3px `--sky-400`
ring at 2px offset on every interactive element; `outline: none` appears nowhere in the
system. **Disabled** — 45% opacity, no colour change. **Selected** — 1.5px sky-600 border
plus a sky-100 fill, never colour alone.

### Transparency and blur
Blur is not used. `backdrop-filter` is banned outright. Transparency appears in exactly
three places: overlay scrims, the `--ov-plate-bg` plate at 96%, and white text at 72% on
dark bands.

### Fixed and sticky elements
Header sticks at the top; the three-action bar (Message · Call · See availability) sticks to
the bottom on mobile — a tier-one component, since conversion happens there. The trust bar
overlaps the hero by 3rem. Nothing else is pinned.

---

## ICONOGRAPHY

**No icon assets were supplied with the brief, and the brief itself leaves the icon set
unchosen** (§10: "Chốt icon set — đề xuất Lucide"). Following that recommendation:

- **Lucide is linked from CDN** (`https://unpkg.com/lucide@0.544.0/dist/umd/lucide.min.js`),
  stroke width **1.5**, 20px in UI and 24px in the trust bar, currentColor. This is a
  **flagged substitution** — see *Open questions* below.
- **The brief requires custom-drawn glyphs** for the four objects Lucide handles generically:
  glasshouse, bell tent, fire pit, washroom trailer. Those are not drawn here; nothing in
  this system invents them.
- Generic icon clichés are banned by name: clouds, sparkles, and tick-in-a-blue-circle.
  If an icon has no literal referent on the property, use a number or a word instead.
- **The system's own glyphs are typography, not icons**, and each has exactly one job:
  `→` in a button badge (navigates), `▶` in a media disc (plays), `✦` leading an eyebrow,
  `+ −` on accordion rows, `✓ ✕` in the inclusion table, `○ ◑ ● —` for the four calendar
  states. Do not swap them for icons and do not add new ones.
- **Emoji are never used**, in any surface.
- No icon font, no sprite sheet, no PNG icons.

## Brand assets

**Vietnamese Bridge Edmonton has no drawn logo.** The brief's own outstanding-work list opens with
"draw the real logo/wordmark — currently only type rules exist". Accordingly this system
ships a **type-only `Wordmark`** component: the name in Bricolage Grotesque 600 at
`wdth 92 / opsz 14`, uppercase, 0.12em tracking — the one surviving use of that family. Nothing has been drawn, reconstructed or
approximated. The brief mentions a "22px glasshouse mark" as an intention; it does not exist
and must not be invented.

`assets/images/hero-meadow.png` is the one supplied photograph — an open meadow below
mountains, used as the homepage hero. **It is not a photograph of the property**, so treat it
as a stand-in: the brand ships only real photographs of the hill, and every other image slot
renders `Photo`'s labelled reservation frame until real files arrive.

---

## Index

| Path | What it is |
|---|---|
| `styles.css` | Global entry — `@import` list only. Link this one file. |
| `tokens/` | `fonts` · `colors` · `typography` · `spacing` · `layout` · `radius` · `elevation` · `motion` · `base` |
| `guidelines/` | 19 foundation specimen cards (Colors, Type, Spacing, Brand) |
| `components/` | 46 components in 10 groups, each with `.jsx`, `.d.ts`, `.prompt.md` and a group card |
| `ui_kits/website/` | Click-through recreation of the marketing site — see its README |
| `thumbnail.html` | Homepage tile |
| `SKILL.md` | Agent Skills wrapper for use in Claude Code |

### Components

**core** — `Button` · `MediaButton` · `Badge` · `Eyebrow` · `TextLink` · `Card` · `Icon`
**composition** — `ArcMedia` · `FloatStack` · `DisplayHeadline`
**brand** — `Wordmark`
**forms** — `Field` · `Input` · `Textarea` · `Select` · `Checkbox` · `Radio` · `GuestCountSlider`
**navigation** — `Header` · `Footer` · `Section` · `Breadcrumb` · `LanguageSwitcher` · `MobileStickyBar`
**content** — `Hero` · `HeroSplit` · `TrustBar` · `FactsCard` · `StatBlock` · `ServiceCard` · `ProcessSteps` · `Timeline` · `CTABlock`
**media** — `Photo` · `ImageWithCredit` · `GalleryGrid` · `ComparisonSlider`
**data** — `DataTable` · `PricingTable` · `IncludeExcludeTable` · `ComparisonTable` · `Accordion`
**cards** — `TestimonialCard` · `CaseStudyCard`
**booking** — `AvailabilityCalendar` · `BookingWidget` · `EstimateCalculator` · `AddOnPicker` · `StepProgress`
**feedback** — `Alert` · `EmptyState` · `Modal`

The inventory is the brief's §5 list. Two P2 entries are **not built**, both because they
need source material this system does not have:

- **Interactive site map** — needs a real site plan; the brief also requires every hotspot
  to be tabbable with a text-equivalent table, which cannot be faked.
- **Booking flow (4 steps)** as a standalone screen — `StepProgress`, `AvailabilityCalendar`,
  `AddOnPicker` and `EstimateCalculator` are all built and composed on the Venue screen;
  only the wrapper is absent.

**Intentional additions** (not in the brief's §5 list):

- `ArcMedia` · `FloatStack` · `DisplayHeadline` — the three v2.0 composition primitives,
  so the arc, the float and the display headline are components rather than conventions.
- `Wordmark` — a placeholder lockup, so no consumer invents a logo.
- `MediaButton` — named in v1.2 (`.btn-media`) but not listed in §5.
- `StepProgress` — the progress bar the four-step booking flow requires.
- `Photo` — the ratio-lock wrapper §4.3 mandates for every image frame.
- `Icon` — a Lucide wrapper, so no consumer hand-rolls an SVG.
- `HeroSplit` · `FactsCard` · `BookingWidget` — the homepage hero pattern taken from the
  reference board at the client's request (split hero with an arc-masked photograph, a
  one-card fact row divided by hairlines, and a floating date-picker card). `TrustBar` gained
  an `overlap` flag and a dark tone in the same pass.

## Accessibility floor

WCAG 2.2 AA. Body text ≥4.5:1, component borders ≥3:1, touch targets ≥44×44px (the brief
exceeds the AA minimum of 24px deliberately). Colour never carries meaning alone — the four
calendar states each ship a colour, a glyph and a word; form errors pair an icon with text;
inline links keep their underline. Focus is visible everywhere. Labels are real `<label for>`
elements above their control; placeholder-as-label is banned. Lightbox, accordion, calendar
and modal are all keyboard-operable, with Esc closing and focus returning to the trigger.

## Performance budget

LCP < 2.5s on mobile 4G · INP < 200ms · CLS < 0.1 · homepage first load < 1.5MB · hero video
< 3MB with a poster and no mobile autoplay · gallery images < 200KB each · two font files in
the first viewport. Noto SC (2–8MB of CJK) loads **only** under `lang="zh"`. Google Maps and
the 360 tour embed only after a click.

## Open questions for the client

1. **Fonts are loaded from Google Fonts, not self-hosted.** No font binaries were supplied.
   If you want them self-hosted (recommended for the performance budget), send the woff2
   files and `tokens/fonts.css` becomes `@font-face` rules.
2. **Icons are Lucide from CDN — a flagged substitution.** The brief recommends Lucide but
   also requires custom glyphs for glasshouse, bell tent, fire pit and washroom trailer.
   Send those four SVGs and they replace the Lucide equivalents.
3. **No photography exists in the system.** Send real property photographs — ideally the
   same view in sun and in rain, which the `ComparisonSlider` is built around, and at least
   one winter frame so the `plate` overlay can be tested against snow.
4. **No logo.** Send the mark when it is drawn, or confirm the type-only wordmark is final.
5. **The four companion files** (`03b-design-tokens.json`, `03c-COMPONENT-AUDIT`,
   `05-landing-page.html`, the business plan) would let this system be checked against the
   values actually in production.
