---
name: Dabbleskin (placeholder brand)
description: A lotion range presented as a paint-chip fan deck; every product is one colour chip. Provisional identity pending the real brand guide.
colors:
  paper: '#f4f5f2'
  stock: '#e6e8e3'
  ink: '#1c1b22'
  ink-soft: '#4a4853'
  chip-kelp: '#2F6B5A'
  chip-glacier: '#9CC9E3'
  chip-fig: '#5B2A4A'
  chip-rose-clay: '#D98C8C'
  chip-apricot: '#F2994A'
  chip-midnight: '#34306B'
typography:
  display:
    fontFamily: 'Bricolage Grotesque, ui-sans-serif, sans-serif'
    fontSize: 'clamp(3rem, min(7vw, 11svh), 6rem)'
    fontWeight: 700
    lineHeight: 0.92
    letterSpacing: '-0.04em'
  headline:
    fontFamily: 'Bricolage Grotesque, ui-sans-serif, sans-serif'
    fontSize: 'clamp(2.5rem, 5vw, 4.25rem)'
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: '-0.035em'
  title:
    fontFamily: 'Bricolage Grotesque, ui-sans-serif, sans-serif'
    fontSize: 'clamp(0.95rem, 1.4vw, 1.2rem)'
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: '-0.02em'
  price:
    fontFamily: 'Bricolage Grotesque, ui-sans-serif, sans-serif'
    fontSize: '2.25rem'
    fontWeight: 600
    lineHeight: 1.1
    fontFeature: '"tnum" 1'
  body-lead:
    fontFamily: 'Hanken Grotesk, ui-sans-serif, sans-serif'
    fontSize: '1.125rem'
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: 'Hanken Grotesk, ui-sans-serif, sans-serif'
    fontSize: '0.875rem'
    fontWeight: 400
    lineHeight: 1.43
  action:
    fontFamily: 'Hanken Grotesk, ui-sans-serif, sans-serif'
    fontSize: '1rem'
    fontWeight: 600
    lineHeight: 1.5
  label:
    fontFamily: 'Red Hat Mono, ui-monospace, monospace'
    fontSize: '0.75rem'
    fontWeight: 400
    lineHeight: 1.33
    letterSpacing: '0.1em'
  chip-code:
    fontFamily: 'Red Hat Mono, ui-monospace, monospace'
    fontSize: '0.62rem'
    fontWeight: 400
    lineHeight: 1.33
    letterSpacing: '0.12em'
rounded:
  tag: '4px'
  chip: '10px'
  swatch-card: '14px'
  sheet: '2rem'
  pill: '9999px'
spacing:
  gutter: '20px'
  gutter-wide: '32px'
  chip-gap: '12px'
  chip-gap-wide: '16px'
  block: '32px'
  section: '96px'
  section-wide: '128px'
  container: '90rem'
components:
  button-primary:
    backgroundColor: '{colors.ink}'
    textColor: '{colors.paper}'
    typography: '{typography.action}'
    rounded: '{rounded.pill}'
    padding: '14px 24px'
  button-primary-compact:
    backgroundColor: '{colors.ink}'
    textColor: '{colors.paper}'
    rounded: '{rounded.pill}'
    padding: '8px 16px'
  button-inverse:
    backgroundColor: '{colors.paper}'
    textColor: '{colors.ink}'
    typography: '{typography.action}'
    rounded: '{rounded.pill}'
    padding: '14px 24px'
  filter-chip:
    backgroundColor: 'transparent'
    textColor: '{colors.ink}'
    rounded: '{rounded.pill}'
    padding: '8px 16px'
  filter-chip-pressed:
    backgroundColor: '{colors.ink}'
    textColor: '{colors.paper}'
    rounded: '{rounded.pill}'
    padding: '8px 16px'
  paint-chip:
    backgroundColor: '{colors.chip-fig}'
    textColor: '{colors.paper}'
    rounded: '{rounded.chip}'
  paint-chip-band:
    backgroundColor: '{colors.paper}'
    textColor: '{colors.ink}'
    padding: '8px 12px 38px'
  provenance-tag:
    backgroundColor: '{colors.paper}'
    textColor: '{colors.ink}'
    typography: '{typography.chip-code}'
    rounded: '{rounded.tag}'
    padding: '4px 8px'
---

# Design System: Dabbleskin (placeholder brand)

> **Provisional.** The palette, wordmark, chip colours and brand name are placeholders that ship until the user's logo and brand guide arrive (see PRODUCT.md, Brand Commitments). The _structure_ below (chip anatomy, colour rationing by role, ink-only actions, viscous motion) is the durable system. The values will be swapped. Packaging is drawn SVG standing in for product photography. The texture images are labelled stock photos. Prices are synthetic and carry the SAMPLE mark.

## Overview

**Creative North Star: "The Swatch Deck"**

The range is a paint-chip fan deck. Each lotion is one matte colour chip with a die-cut rivet hole, a printed chip code and a white foot band. Visitors see the whole range at once as a fan riveted at its foot. They pull one chip to meet a product, then scroll through each product as a full-bleed sheet drenched in that product's colour. Last, they filter the deck by skin need before leaving through Shop. Everything around the chips is cool chip-stock white and near-black ink, so the six colours carry all the saturation on the page.

The mood is crisp, printed and tactile, more trade sample book than spa. Type is a tight, heavy grotesque at the top of the hierarchy, a plain humanist grotesque for reading, and a mono for printed spec data (codes, spec labels, counts). Depth is physical: chips cast soft shadows, product sheets stack like cards sliding over each other, and the motion is slow and damped like thick cream.

**Key Characteristics:**

- Six saturated chip colours, each owned by exactly one product, on a neutral paper/stock/ink ground.
- The paint chip (swatch body, foot band, rivet hole, code line) is the repeating unit across hero, filter, texture scale and close.
- Ink alone carries actions: every button is an ink (or inverse paper-on-ink) pill.
- Tabular, mono-labelled spec rows, like a printed swatch card.
- Viscous, damped motion (cubic-bezier(0.16, 1, 0.3, 1)) over long durations.

## Colors

A cool, almost colourless ground (paper, stock, ink) under six saturated product colours that never mix with each other.

### Primary

- **Deck Ink** (ink): the one action colour and main text colour. Fills every button, the pressed filter chip, the closing section and the footer. It is also the selection highlight and the scrollbar thumb.

### Tertiary: the six chip colours (one per product)

- **Kelp Green** (chip-kelp): Kelp Water, gel. Light text on top.
- **Glacier Blue** (chip-glacier): Glacier Milk, fluid. Dark text on top.
- **Fig Plum** (chip-fig): Fig Velvet, satin. Light text on top.
- **Rose Clay** (chip-rose-clay): Rose Clay, soft-matte. Dark text on top.
- **Apricot** (chip-apricot): Apricot Butter, rich. Dark text on top.
- **Midnight Indigo** (chip-midnight): Midnight Oat, cushion. Light text on top.

Each chip colour is stored on its product record together with an `on` flag (light/dark) that picks the text colour that passes contrast. Derived tints are made with `color-mix(in oklab, <chip> N%, white)`. The texture-scale gradation uses steps of 22/42/62/82/100%, and the photo card behind the pack is a 58% tint. Packaging shading mixes toward #0b0a10 (62%) and white (80%).

### Neutral

- **Chip-Stock Paper** (paper): the page ground, every chip's foot band, the pack labels and inverse button fills.
- **Stock Grey** (stock): the texture section ground and the "slot" ledge the filter chips sink into. One step darker than paper.
- **Soft Ink** (ink-soft): secondary copy on paper (leads, kinds, counts, scale ends).

### Named Rules

**The One Owner Rule.** Each chip colour belongs to exactly one product and appears only where that product appears (its chip, its sheet, its pack, its tints). A product colour never decorates a section, heading or control that isn't that product's.

**The Ink Carries Actions Rule.** Buttons and pressed states are ink on paper, or paper on ink in the dark close. On a sheet in a light-text chip colour, the ink button gains a 1px paper ring at 60% opacity. Never fill a button with a chip colour.

## Typography

**Display Font:** Bricolage Grotesque (with ui-sans-serif, sans-serif), self-hosted variable font, weights 200 to 800
**Body Font:** Hanken Grotesk (with ui-sans-serif, sans-serif), self-hosted variable font, weights 100 to 900
**Label/Mono Font:** Red Hat Mono (with ui-monospace, monospace), self-hosted

**Character:** A heavy, tightly tracked grotesque with a lot of personality for names and claims. A quiet grotesque for reading. A mono that reads like printing on the back of a swatch card.

### Hierarchy

- **Display** (700, clamp(3rem, min(7vw, 11svh), 6rem), line-height 0.92, -0.04em): the hero headline only. Product names on their sheets use the same voice at clamp(3.25rem, 8vw, 6rem), line-height 0.9, and the closing line uses clamp(2.75rem, 6vw, 5.5rem).
- **Headline** (700, clamp(2.5rem, 5vw, 4.25rem), line-height 0.95, -0.035em): section headings (Find yours, Textures).
- **Title** (700, clamp(0.95rem, 1.4vw, 1.2rem), -0.02em): the product name printed on a chip's foot band. Truncates and never wraps.
- **Price** (display face, 600, 2.25rem on sheets, tabular figures): always rendered through the Price component, which appends the SAMPLE mark.
- **Body lead** (400, 1.125rem, line-height 1.625): section and sheet leads, capped at 36 to 50ch.
- **Body** (400, 0.875rem): spec values, nav, filter chips.
- **Label** (mono, 0.75rem, +0.1em, uppercase): spec-row terms (Chip / Finish / Size / Skin / Key), filter result counts and scale ends.
- **Chip code** (mono, 0.62rem, +0.12em, uppercase, 85% opacity): the printed code line (DD-01…DD-06) in the top-left corner of every chip, and the stock-photo provenance tag.

### Named Rules

**The Printed Spec Rule.** Mono uppercase is reserved for printed data: chip codes, spec-row terms, counts, the scale ends and provenance tags. It never sits above a heading as a decorative kicker.

**The Tabular Figures Rule.** Sizes and prices use tabular numerals (`tabular-nums`) so spec columns and prices line up like a printed card.

## Layout

A centred container (max 90rem) with 20px side gutters, widening to 32px from 640px. Major moments use a 12-column grid at 1024px and up, split 6/6 (copy left, object right). The hero fills the viewport below the 4rem sticky nav: min(100svh − 4rem), capped at 60rem tall and at least 38rem on large screens. The fan deck is riveted bottom-right, with its pivot at about 64% across and 84% down its half.

Product sheets are full-bleed in their chip colour. On viewports at least 64rem wide **and** 45rem tall (the `stack` variant), each sheet becomes sticky at full viewport height with 2rem top corners, so the next sheet slides up over the last like pulling the next card. Below that size they scroll normally. Rows of chips run in 3 columns on phones and 6 from 640px, with 12px gaps (16px from 640px), at chip aspect ratios between 5:8 and 5:9.

Vertical rhythm: section tops at 96px (128px at 1024px and up), 20 to 24px between a heading and its lead, and 32 to 40px from the lead to the controls.

**The Whole Range At Once Rule.** Wherever the range is shown it appears as all six chips together (fan, filter row, texture scale, close row), never as a paginated carousel or a subset grid.

## Elevation & Depth

Depth is physical and ambient: soft, low-contrast shadows tinted with ink (rgba 20,18,30) make paper chips feel lifted off a desk. There are no hard offset shadows. Layering also does the work: sheets stack over sheets, and the filter section overlaps the last sheet by 2rem with rounded top corners.

### Shadow Vocabulary

- **Chip lift** (`0 18px 40px -16px rgba(20,18,30,0.45), 0 1px 3px rgba(20,18,30,0.2)`): every paint chip.
- **Sheet edge** (`0 -30px 60px -30px rgba(20,18,30,0.45)`): an upward shadow where one stacked sheet slides over another (sheets 2 to 6, and the Find yours section).
- **Slot lip** (`0 -10px 24px -14px rgba(20,18,30,0.4)`): the stock-coloured ledge the filter chips sink into.
- **Pack drop** (`drop-shadow(0 24px 30px rgba(10,9,16,0.35))`): drawn packaging standing on a sheet.
- **Rivet hole** (`inset 0 1.5px 2px rgba(20,18,30,0.55)`): the die-cut hole, filled with whatever ground sits behind the chip.

### Named Rules

**The Paper Not Plastic Rule.** Shadows are soft, wide and ink-tinted, like card stock resting on a surface. Never use glossy highlights, glows or hard offset blocks.

## Shapes

Small, deliberate radii and one big curve. Chips have 10px corners and the tilted photo/texture card on a sheet has 14px. Stacked sheets and the overlapping filter section have 2rem top corners. Every action and filter is a full pill, and small printed tags use 4px. Tilt is part of the vocabulary: chips in the close row alternate ±1.5°, the texture card on a sheet leans 4°, and sunk filter chips tilt ±3°. The die-cut hole is a 14px circle centred 1.4rem above each chip's foot. That point is also the rivet every fan chip turns on.

## Components

### Buttons

- **Shape:** full pill (rounded.pill).
- **Primary:** ink fill, paper text, semibold, 14px × 24px ("Shop the range", "Shop {product}"). A compact variant (8px × 16px, 0.875rem) sits in the nav and the phone deck strip. A tighter one (6px × 14px, 0.75rem) sits on the pulled chip's band.
- **Hover / Focus:** fill fades to 85% ink. Focus is a 2px currentColor outline, offset 3px.
- **Inverse:** paper fill, ink text, on the ink close section only.
- **Text link partner:** a semibold underlined link sits next to the primary ("Find your texture", "Help me choose"). Underlines are 1px with a 0.22em offset.

### Chips (filters)

- **Style:** pill, 1px border in ink at 25%, ink text, semibold 0.875rem, 8px × 16px.
- **State:** hover darkens the border to full ink. Pressed (`aria-pressed`) fills with ink and switches to paper text. A live mono count line under the row reports matches ("2 of 6 chips for dry skin").

### Paint Chip (signature component)

The repeating unit. From top to bottom:

- **Swatch body:** the product colour, filling the flexible upper part, with the mono chip code at top-left. It optionally holds the drawn pack (84% of body height, centred, bleeding 5% off the bottom) or a five-step tint gradation (texture scale).
- **Foot band:** paper, ink text, 8px 12px padding with about 38px bottom padding that clears the rivet hole. It holds the product name (title), then a kind/finish/size line and the price where relevant.
- **Rivet hole:** a 14px inset circle filled with the chip's ground colour (paper, stock or ink), so it reads as a hole.
- **Corner / shadow:** 10px radius, chip lift shadow.
- **States:** linked chips lift 12px on hover (500ms viscous). The pulled chip in the fan gets a 2px ink ring. Non-matching filter chips sink 46% into the slot, fade to 45% opacity, desaturate to 0.35 and tilt ±3° over 900ms.

### Fan Deck (signature component)

Six chips share one rivet point. Closed, they sit almost stacked, with a 70ms stagger as they fan open. Open, they spread from −64° in 13° steps. The spread widens up to 30% across the first viewport of scroll and narrows to 0.82 on phones. Clicking pulls a chip, which straightens to −4° and rises 10% (1100ms viscous). Until the visitor touches the deck, it auto-cycles the pulled chip every 3.8s. This stops under reduced motion. The pulled chip's band shows its price and its own Shop button. On phones, the name, price and Shop sit in a strip below the deck.

### Product Sheet

A full-bleed section in the product's colour. On the left: the name in display type, a lead, a five-row spec list (mono uppercase terms at 75% opacity over a 25% currentColor top rule), and then the price and Shop pill. On the right: a tilted 14px card in a 58% tint holding the texture photo (multiply blend), labelled "Texture · stock photo" in a paper provenance tag, with the drawn pack standing in front.

### Price

The figure in tabular numerals, followed by a superscript mono "SAMPLE" mark (0.55rem minimum, 65% opacity). The mark stays on every price until real prices replace the data.

### Navigation

A sticky 4rem paper bar with a 10% ink bottom rule: wordmark at the left, three 0.875rem medium links that underline on hover (hidden below 768px), and a compact ink Shop pill at the right.

## Do's and Don'ts

### Do:

- **Do** give each product exactly one chip colour, and carry it through that product's chip, sheet, pack and tints only (The One Owner Rule).
- **Do** keep every action an ink pill (paper-on-ink in the dark close), with a 60% paper ring when it sits on a light-text chip colour.
- **Do** build any new product display from the paint chip: swatch body, paper foot band, mono code line, rivet hole, 10px corners, chip lift shadow.
- **Do** use mono uppercase only for printed data (codes, spec terms, counts, provenance), and use tabular numerals for sizes and prices.
- **Do** animate with the viscous ease, cubic-bezier(0.16, 1, 0.3, 1), at long durations (500 to 1100ms), and collapse motion under prefers-reduced-motion.
- **Do** keep the SAMPLE mark on prices and the "stock photo" tag on placeholder imagery until real content replaces them.

### Don't:

- **Don't** fill a button, link or section accent with a chip colour, or put two products' colours on one element.
- **Don't** show the range as an equal product-card grid with photo, title and button on white. The chip, the sheet and the fan replace it.
- **Don't** place mono uppercase kickers above headings.
- **Don't** use hard offset or glossy shadows. Depth is soft, ink-tinted and paper-like.
- **Don't** add reviews, ratings, certifications or clinical claims (PRODUCT.md: no fabricated proof).
