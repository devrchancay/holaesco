# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Owners of small local businesses in Spanish-speaking countries: shops, restaurants, practices and
neighbourhood or city services. They sell and answer customers through WhatsApp
and social networks today, usually with no website or system of their own. They
are not technical: words such as "dominio" need plain-language explanations.
They read the site on a phone and decide by writing on WhatsApp.

## Product Purpose

Esco sells four services to those businesses: websites, apps, custom systems
and AI assistants. The site exists to explain each service in plain language,
show what it costs or how it is quoted, and move the visitor to a WhatsApp
conversation. Success is a business owner starting that conversation.

## Positioning

Confirmed by the owner (2026-12-08) as true today:

- The price and what it includes are given in writing before any work starts.
- The client talks directly to a person on WhatsApp, the channel they already
  use. No forms, no meetings.
- Entry is cheap: a website starts at $100 with the domain and the first year online
  included, and the client can grow later.
- Everything stays in the client's name: the domain and the content. The
  client is not tied to Esco.

## Operating Context

- Esco is one person working under their own brand. That person quotes, builds
  and answers WhatsApp.
- The sales flow, as stated on the site: the client explains what they need on
  WhatsApp in four questions, receives the price in writing, sees the work and
  approves it with one round of changes included, and then it is published.
- Websites have a public starting price. Apps, systems and AI are quoted per
  project.

## Capabilities and Constraints

- Services and the claims attached to each one live in `src/i18n/es.ts`.
- The site is Spanish only for now. i18n is set up so other locales can be
  added.
- The site ships HTML and CSS only, no JavaScript, for speed on phones. One
  exception, asked for by the owner on 2026-12-15: a form inside a guide that
  builds a request for an AI assistant from the reader's details. It runs in the
  browser and sends nothing anywhere.
- AI assistants answer only with business data the client approves, hand over
  to a person when they do not know, and have a monthly spending cap.
- The website price includes a .com domain and hosting for the first year
  (decided by the owner on 2026-12-14). From the second year the client pays
  only the domain renewal, about $15 a year, at cost. Third-party usage costs
  are not included.

Confirmed by the owner on 2026-12-08:

- The $100 website has up to 3 sections; Esco helps write the texts and uses the
  client's photos when they have them.
- A simple website is delivered in 2 days.
- Every website comes with a kit personalised with the client's data, included
  in the price and sent as a PDF over WhatsApp (decided by the owner on
  2026-12-14). It is built from `kit/` at the repository root: WhatsApp
  replies, a month of posts, a Google Maps guide, printable QR codes, and a
  skill (plus plain instructions) that teaches an AI assistant the business so
  it can draft text for the owner. The kit's assistant does not answer the
  business's customers by itself; that is the AI assistant service.
- There is no monthly plan.
- Payment: bank transfer or credit card.
- The website price goes up with more sections and with integrations with
  other systems.
- Hosting is Cloudflare (Workers static assets). The site is live at
  `https://holaesco.com` (since 2026-12-14).
- Esco serves Spanish speakers in any country (decided by the owner on
  2026-12-14); everything is coordinated over WhatsApp. Esco operates from
  Ecuador.
- Prices are in US dollars and written `US$`, because `$` means pesos in much
  of Latin America.

Undecided, do not invent:

- The social profile URLs (`src/config/site.ts`).
- Delivery times for anything other than a simple website.

## Brand Commitments

- Name: Esco. Logo wordmark in `src/assets/logo.svg`.
- The implemented direction is "4 · Estudio" from the Claude Design canvas
  "Esco: propuestas de marca".
- Voice: direct, short sentences, no jargon, first person plural ("te
  contestamos", "cuéntanos"). Decided by the owner on 2026-12-08: the site
  speaks as a team and shows no personal name or photo.
- Location shown: none. The site addresses Spanish speakers in any country.
- Asking for a quote is free and carries no commitment; the site says so next
  to its main contact buttons.

## Evidence on Hand

- Product renders for the hero, the four services and the six system examples,
  in `src/assets/images/`.
- No client work to show yet: the "Trabajos" section holds two placeholders
  (`[PILOTO 1]`, `[PILOTO 2]`).
- No testimonials, client logos, metrics or press. Future work must not
  fabricate any of them.

## Product Principles

1. Say the price. A number or "con cotización" next to every service, never
   "contáctanos para más información".
2. Plain words first. If a neighbourhood shop owner would not use the term,
   explain it or replace it.
3. WhatsApp is the only door. Every path on the site ends in the same
   conversation.
4. Promise only what Esco can deliver. The plural voice is fine; a team size,
   scale or track record that does not exist is not.
5. The client owns it. Ownership of the domain and content is stated wherever
   trust is at stake.

## Guides

Decided by the owner on 2026-12-15: the site publishes a small set of guides
under `/guias/` that answer what an owner asks right before buying (price,
Google Maps, and similar), instead of a general blog. Each guide ends in the
WhatsApp button. They exist to be found in search now that the site no longer
targets one country. Keep them few, concrete and true to the offer.

## After publishing (stated by the owner on 2026-12-15)

- Esco is a team of several developers. Most of its projects are confidential
  and are not shown as references. This replaces the earlier "one person"
  description above.
- After a website is published, Esco monitors how it ranks in search and keeps
  adjusting it. No position is promised.
- Maintenance covers security updates and small changes: a phone number, a new
  service, a text or an image.
- Websites are prepared so search engines and AI assistants can understand
  them, and that is tested. Appearing in answers is not promised.
- A website is built by the team checking each detail (phones, browsers, speed,
  search), not from a single request to an AI tool. The site may say so.
- Not promised on the site until the owner confirms it: help when the domain
  comes up for renewal, and that an AI assistant will recommend the business.

