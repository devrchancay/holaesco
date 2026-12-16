---
name: Esco
description: Marketing site for Esco. Websites, apps, systems and AI for small local businesses in Spanish-speaking countries.
colors:
  plum: "#4a1f45"
  plum-dark: "#321430"
  plum-line: "#6b3f66"
  plum-raised: "#5c2c56"
  plum-outline: "#b79ab4"
  mango: "#ffb347"
  mango-hover: "#ffa424"
  ink: "#22101f"
  text-soft: "#46323f"
  text-muted: "#5f4a5c"
  line: "#ede3ec"
  surface: "#fbf8fb"
  tint: "#f6eef5"
  tint-line: "#dcc8d9"
  white: "#ffffff"
typography:
  display:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(38px, 5vw, 64px)"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(30px, 3.6vw, 44px)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  call-to-action:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(30px, 4vw, 48px)"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "27px"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  subtitle:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 600
    lineHeight: 1.55
  lead:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.55
rounded:
  control: "10px"
  thumb: "12px"
  image: "16px"
  hero: "20px"
  card: "24px"
spacing:
  gutter: "24px"
  card-inset: "12px"
  grid-gap: "24px"
  section: "96px"
  page-width: "1160px"
components:
  button-primary:
    backgroundColor: "{colors.mango}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 28px"
    height: "54px"
  button-primary-hover:
    backgroundColor: "{colors.mango-hover}"
  button-plum:
    backgroundColor: "{colors.plum}"
    textColor: "{colors.white}"
    rounded: "{rounded.control}"
    padding: "0 20px"
    height: "46px"
  button-plum-hover:
    backgroundColor: "{colors.plum-dark}"
  button-outline:
    backgroundColor: "{colors.white}"
    textColor: "{colors.plum}"
    rounded: "{rounded.control}"
    padding: "0 20px"
    height: "46px"
  button-outline-hover:
    backgroundColor: "{colors.tint}"
  panel-offer:
    backgroundColor: "{colors.plum}"
    textColor: "{colors.white}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-inset}"
---

# Design System: Esco

## Overview

**Creative North Star: "El estudio de barrio"**

Esco looks like a professional studio that happens to be around the corner:
careful with details, never corporate or cold. The page is mostly white and
quiet, with one serious colour (plum) carrying the brand and one warm colour
(mango) reserved for the thing the visitor is meant to press.

Everything is flat and firm. There are no shadows, gradients or decorative
effects; surfaces are separated by a hairline or a change of background. A
visitor on a phone, with little technical vocabulary, should understand what is
tappable at first sight.

The site ships as HTML and CSS only. Nothing in the visual system may depend on
JavaScript. The one script on the site is a tool, not decoration: the request
builder inside a guide (see Request builder).

**Key Characteristics:**

- White page, plum type and one plum panel per page for the main offer.
- Mango appears only on the primary contact button and as small list markers
  on plum.
- Flat surfaces; depth comes from hairlines and tinted backgrounds.
- Large rounded cards (24px) that hold a rounded image (16px) inset by 12px.
- Product renders on a pale lilac background are the only imagery.

## Colors

A two-colour brand on white: plum for identity and text emphasis, mango for
action. Neutrals are all tinted towards plum, never pure grey.

### Primary

- **Ciruela** (`plum`): headings on white, the main offer panel, the footer,
  solid secondary buttons, link colour, focus ring on light surfaces.
- **Ciruela oscura** (`plum-dark`): hover state of plum buttons and links.

### Secondary

- **Mango** (`mango`): the primary WhatsApp button, list markers on plum
  surfaces, text selection, focus ring on plum surfaces. `mango-hover` is its
  pressed-in hover.

### Neutral

- **Tinta** (`ink`): body text and text on mango.
- **Texto suave** (`text-soft`): descriptions and leads under a heading.
- **Texto tenue** (`text-muted`): the smallest supporting text (step labels,
  reassurance note). Lowest contrast allowed for text.
- **Línea** (`line`): hairlines and card borders on white.
- **Superficie** (`surface`): background of the secondary services band.
- **Lila claro** (`tint`): image placeholder background, outline-button hover,
  description text on plum.
- **Línea lila** (`tint-line`) and **Línea ciruela** (`plum-line`): borders on
  tinted and plum surfaces.
- **Ciruela elevada** (`plum-raised`) and **Contorno ciruela** (`plum-outline`):
  fill and outline of small controls that sit on plum (the social links in the
  footer). The outline clears 3:1 against plum.

### Named Rules

**The One Mango Rule.** Mango fills exactly one kind of element: the button
that opens WhatsApp for the main offer. Other contact buttons are plum or
outlined. If two mango buttons are visible in the same viewport, one is wrong.

**The Ink On Mango Rule.** Text and icons on mango are always `ink`, never
white or plum.

## Typography

**Display Font:** Bricolage Grotesque 700 (with system-ui, sans-serif)
**Body Font:** Figtree 400 and 600 (with system-ui, sans-serif)

**Character:** A display face with visible personality for short statements,
paired with a plain, very legible sans for everything else. Both are
self-hosted through Astro's fonts API; only these three weights are loaded.

### Hierarchy

- **Display** (700, `clamp(38px, 5vw, 64px)`, 1.04, -0.03em): the hero
  sentence only, in plum.
- **Headline** (700, `clamp(30px, 3.6vw, 44px)`, 1.08, -0.02em): one per
  section.
- **Call to action** (700, `clamp(30px, 4vw, 48px)`, 1.06): the footer
  sentence only.
- **Title** (700, 27px, 1.1): service card names, stage titles, and the price
  in the offer panel (30px).
- **Subtitle** (Figtree 600, 19 to 20px): FAQ questions, item names, prices on
  cards, the label of large buttons.
- **Lead** (400, 19 to 20px): the paragraph directly under a display or
  headline, in `text-soft`, capped near 44ch.
- **Body** (400, 17px, 1.55): everything else, including feature lists and
  the label of medium buttons.
- **Label** (400, 15px): reassurance note, offer note, footer tagline.

Sizes are listed here in pixels at the browser's default text size. The
stylesheets write them in `rem` (pixels divided by 16), so the whole scale
follows the text size a visitor sets in the browser.

### Named Rules

**The Sentence Rule.** Headings are complete sentences in sentence case that
end with a full stop or a question mark. No all-caps, no small label above a
heading.

**The Ramp Rule.** A font size is one of the steps above. A size that is not
on the list is a new step: add it here first, or use the nearest one.

**The Two Weights Rule.** Figtree is used at 400 and 600 only; Bricolage at 700
only. Emphasis comes from size and colour, not from extra weights.

## Layout

A single centred column, 1160px wide with 24px gutters. Sections are separated
by 88 to 96px of vertical space; the secondary services band is the only
full-width background change.

Sections alternate rhythm on purpose: a panel with a large image, a list of
rows, an image beside a list, a two-column set of questions. The hero and
section headings use wrapping flex rows.

Explicit breakpoints are few: 480px (hero actions), 640px (header logo centred
below it), 760px (stages become two columns), 800px (offer panel becomes two columns) and
860px (service rows and the examples section go side by side).

The sticky header (69px) holds only the logo.

Every tappable target is at least 44px tall.

## Elevation & Depth

Flat. There are no shadows anywhere. Depth is conveyed by a 1px `line` border,
by the `surface` band behind the secondary services, and by the plum panel and
footer.

### Named Rules

**The No Shadow Rule.** Do not add `box-shadow`, blur or gradients to separate
surfaces. Use a hairline or a background change.

## Shapes

Rounded rectangles throughout, in a nested scale: containers 24px, the hero
image 20px, images inside cards 16px, small thumbnails 12 to 14px, controls
10px. An image inside a card is always inset by 12px, so the inner radius reads
as concentric with the outer one. List markers are 6px round dots. Borders are 1px
(1.5px on outlined buttons).

## Components

### Buttons

Firm and direct: flat, solid, no shadow.

- **Shape:** gently rounded (10px), Figtree 600, icon and label separated by
  10px. Three heights: 46px, 54px and 58px.
- **Primary (mango):** mango fill with ink text. Used for the main contact
  action in the hero, the offer panel and the footer.
- **Plum:** plum fill with white text, for a contact action on a white section
  that is not the main one.
- **Outline:** 1.5px plum border, plum text, for contact actions inside
  secondary cards.
- **Contact buttons** always carry the WhatsApp glyph before the label and open
  the chat with a message written for that service (`ContactButton.astro`).
- **Hover / Active / Focus:** background darkens over 0.15s; pressing moves the
  button down 1px; focus shows a 3px ring offset by 3px, plum on light
  surfaces and mango on plum.

### Cards / Containers

- **Service row:** secondary services are a list, not a card grid: a 4:3
  image, then title, description and three bullet features, then price and an
  outline button, with a hairline between rows. No box around a row.
- **Offer panel:** plum, 24px radius, 12px inset, white text, mango markers and
  a mango button; image and text sit side by side from 800px. One per page.
- **Examples:** one large image beside a plain definition list. Do not repeat
  one tile per example.
- **Kit sample:** three simulated scenes (a chat, a post, an assistant) drawn
  in HTML on white cards (16px radius, 1px `tint-line` border) inset 12px in a
  `tint` surface with 24px radius. Bubbles are `tint` for the other person and
  plum for the owner. The post scene holds one generated product photo on the
  same pale lilac background as the renders. The two chats are the only
  motion on the site: a CSS-only loop (question, typing dots, answer, hold)
  that pauses on hover and is off under `prefers-reduced-motion`. The answer
  keeps its space while hidden so nothing shifts. They show the kit in use; the kit itself is never
  published or linked.

- **Guide (reading page):** one column with a 68ch measure, body at 19px with
  1.6 leading, plum headings from the ramp, plum round markers on lists and
  plum numbers on steps. It ends with one `tint` panel (24px radius) holding a
  plum WhatsApp button. No images, no sidebar.
- **Request builder** (`PromptBuilder.astro`): a form inside a guide. One outlined
  panel (hairline `tint-line`, 20px radius) holding labelled fields with a 1.5px
  `plum-line` outline and 10px radius, a pair of outlined radio options, then the
  generated text on a `tint` block and a plum button to copy it. Without
  JavaScript only the text block shows, with its blanks in brackets.
- **Guide list:** rows separated by hairlines; the title is the link, with a
  one-line summary under it. Used on the home page and on `/guias/`.
- **Guides invitation** (home, `GuidesTeaser.astro`): one `tint` panel (24px
  radius) with a question as the heading, a short lead and a plum button to
  `/guias/` on one side, and the guide list on the other, with `tint-line`
  hairlines. One column on phones.

### Links

Plum, underlined (1px, offset 0.2em); on hover the underline thickens to 2px
and the colour darkens. Standalone links are weight 600 and 44px tall.

### Navigation

A sticky white bar with a bottom hairline and the logo only: left-aligned on
desktop, centred below 640px. It carries no links or buttons.

### Stages

"Así trabajamos" is a list of rows separated by hairlines: on the left what
happens (title in the display font, plum), on the right what the client
receives at that stage. No numbers, no "Paso N" labels, no coloured rule on top.

### Questions

A definition list in two columns on desktop, each entry separated by a
hairline; question in subtitle style, answer in `text-soft`. All answers are
visible; nothing is collapsed.

## Do's and Don'ts

### Do:

- **Do** keep mango for the primary WhatsApp button and nothing larger than a
  button.
- **Do** put a price or "Con cotización" next to every service.
- **Do** keep images inset 12px inside 24px containers.
- **Do** keep every tap target at least 44px tall and every text pair at 4.5:1
  or better.
- **Do** write headings as short sentences with a full stop.

### Don't:

- **Don't** add shadows, gradients, glass effects or gradient text.
- **Don't** put a small uppercase label above a heading.
- **Don't** add a button or links to the header.
- **Don't** lay out content as a grid of identical cards, a row of numbered
  steps, or boxes with a coloured stripe on one edge.
- **Don't** set text in mango on white, or in white on mango.
- **Don't** add JavaScript for visual behaviour.
- **Don't** introduce a third brand colour or a new font weight.
