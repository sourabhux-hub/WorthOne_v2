# Worth One Plan — Founding Access

A single, quiet, high-end landing page inviting a small founding group of financial
advisors into early access for **Worth One Plan** — an AI that turns advisors' existing data
(Orion, Redtail, Google Drive) into finished, branded, compliance-ready client reports.
Worth One Plan is a product of **Worth Advisors**.

The page is deliberately minimal: a barely-there header, a text-led cinematic hero, two
plain-spoken paragraphs that make the product understood, one framed product screenshot as
proof, and a whisper of a footer. Warm near-black canvas, a single champagne-gold accent,
film grain, and slow, weighted motion.

## Stack

- **Next.js 14** (App Router) · **TypeScript** (strict)
- **Tailwind CSS** (design tokens wired into config + CSS variables)
- **Framer Motion** (load choreography, scroll reveals, parallax)
- **Lenis** (inertial smooth scroll)
- **Instrument Serif** + **Inter** via `next/font/google`
- **React Hook Form + Zod** (validation)
- **Resend** (optional — early-access audience)
- **Lucide** (social / arrow icons only)

## Getting started

```bash
pnpm install
cp .env.example .env.local   # edit as needed
pnpm dev                     # http://localhost:3000
```

Then `pnpm build` for a production build, `pnpm start` to serve it.

> **Note on pnpm:** `pnpm-workspace.yaml` marks the transitive native dep `unrs-resolver`
> as not-built (`allowBuilds`), which keeps `pnpm install` / `pnpm build` at exit 0. It is
> a lint-time resolver and is not needed at runtime.

## Environment variables

All optional. Copy `.env.example` → `.env.local`.

| Variable             | Purpose                                                                 |
| -------------------- | ----------------------------------------------------------------------- |
| `RESEND_API_KEY`     | If set (with `RESEND_AUDIENCE_ID`), early-access signups are added to a Resend audience. |
| `RESEND_AUDIENCE_ID` | The Resend audience to add contacts to.                                 |
| `INVITE_CODES`       | Comma-separated allowlist of valid invite codes (case-insensitive).     |

### Early-access capture — provider swap

`lib/subscribers.ts` decides where a signup goes:

- **Resend path** — if both `RESEND_API_KEY` and `RESEND_AUDIENCE_ID` are set, the contact
  is created in your Resend audience (firm name stored as the contact's first name).
- **Dev fallback** — otherwise the signup is appended to `.data/early-access.jsonl` and
  logged to the console. This file is git-ignored. No keys are ever exposed client-side.

To use a different provider (e.g. HubSpot, ConvertKit), replace the Resend branch in
`addSubscriber()` — the route and validation stay the same.

### Invite codes

`Have an invite code?` posts to `/api/invite`, which checks the submitted code against the
`INVITE_CODES` allowlist server-side. A valid code shows a warm confirmation
("Welcome. We'll be in touch within the day."). This is an exclusivity gesture, not real
auth.

## API routes

| Route                 | Method | Behavior                                                          |
| --------------------- | ------ | ----------------------------------------------------------------- |
| `/api/early-access`   | POST   | `{ email, firm? }`, Zod-validated. 400 on invalid, 429 rate-limited, 200 on success. |
| `/api/invite`         | POST   | `{ code }`, checked against `INVITE_CODES`. 401 if unrecognized.  |

Both are IP rate-limited to **5 requests / 10 min** via an in-memory Map
(`lib/rate-limit.ts`). **TODO:** swap for Upstash Ratelimit before deploying to serverless
/ multi-instance environments — an in-memory Map does not survive cold starts.

## Motion & texture

- **Load choreography** — on first paint the grain and vignette settle in, then the
  eyebrow, headline (revealed word-by-word behind a mask), invitation paragraph, and CTA
  fade up in sequence over ~1.6s. Orchestrated with a Framer Motion parent variant
  (`staggerChildren` + `delayChildren`) in `components/hero.tsx`.
- **Film grain** — an inline `feTurbulence` SVG encoded as a `data:` URI (no network
  request), fixed, `mix-blend-mode: overlay` at ~5% opacity. See `.grain-overlay` in
  `app/globals.css`.
- **Scroll reveals** — the two mechanism paragraphs and the proof frame fade + rise once as
  they enter (`components/ui/reveal.tsx`). The proof screenshot also has a slow scroll
  parallax.
- **Ambient** — a warm-gold hero glow breathes slightly; a faint gold glow trails the
  cursor on fine-pointer devices.
- **Reduced motion** — `prefers-reduced-motion: reduce` disables Lenis, parallax, the
  cursor glow, the breathing glow, and the load choreography, degrading to plain fades. The
  page is fully legible and usable static.

## Accessibility

Semantic landmarks, a skip link, real `<label>`s (visually hidden where the design calls
for it), `aria-live="polite"` on both form results, visible 2px gold focus rings, and
`aria-expanded` on the disclosure toggles. All ambient overlays are `pointer-events: none`
and `aria-hidden`. Text colors (`--cream` / `--grey`) meet AA on the warm-black canvas.

## Deploying to Vercel

```bash
vercel                # link + deploy (or `vercel --prod`)
```

Set `RESEND_API_KEY`, `RESEND_AUDIENCE_ID`, and `INVITE_CODES` in the Vercel project's
environment variables. No other configuration is required.

## Assumptions

- **Social links** point at generic Worth Advisors profiles (LinkedIn) and platform roots
  (X, Instagram) — swap for the real handles when available.
- **Privacy / Terms** are minimal on-brand placeholders (`/privacy`, `/terms`,
  `noindex`) so no footer link 404s; replace with real legal copy before launch.
- **`metadataBase`** is set to `https://worthone.worthadvisors.com` — update to the final
  production domain for correct absolute OG URLs.
- Official Orion / Redtail logos are intentionally **not** used — this page names the
  integrations in prose rather than showing a logo wall.
- The Worth AI screenshot (`public/worth-ai-preview.png`) is the single product visual; the
  advisor-platform Figma export was not reproduced as UI.

## Project structure

```
app/
  layout.tsx              fonts, metadata, JSON-LD, Lenis + grain overlays, skip link
  page.tsx                header + four movements + footer
  globals.css             tokens, grain, vignette, type scale, focus rings
  opengraph-image.tsx     warm-black + gold OG image
  privacy/ · terms/       placeholder legal pages
  api/early-access/route.ts
  api/invite/route.ts
components/
  header.tsx              minimal, blur-on-scroll, invite-code link
  hero.tsx                eyebrow, masked-reveal headline, invitation, CTA
  mechanism.tsx           the two paragraphs, slow reveal
  proof.tsx               single framed Worth AI screenshot + caption + parallax
  footer.tsx              mark, principle line, legal + social
  early-access.tsx        inline email/firm capture
  invite-code.tsx         inline passcode
  smooth-scroll.tsx       Lenis provider
  legal-page.tsx          shared shell for privacy/terms
  ui/grain.tsx · reveal.tsx · button.tsx · device-frame.tsx
lib/
  subscribers.ts · rate-limit.ts · validation.ts · use-cursor-glow.ts
```
