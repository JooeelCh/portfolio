# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

pnpm only (`pnpm-lock.yaml`).

```bash
pnpm dev          # http://localhost:3000
pnpm build
pnpm start        # serves the build
pnpm lint
pnpm typecheck
```

There is no test suite. Verify changes with `typecheck`, `lint`, `build` and a browser check in both locales and both themes.

Env vars go in `.env.local` (see `.env.example`). The `RESEND_*` / `CONTACT_*` ones are validated lazily in `src/lib/env.ts`, so the build passes without them and only sending the form fails. Submitting the contact form with real keys sends a real email.

## Git

Work happens on `dev`; `main` is fast-forwarded from it. Release commits are titled with a version (`V1.3.0`).

## Architecture

Bilingual (`es` default, `en`) single-page portfolio on Next.js 16 App Router, with React Compiler enabled. This Next version differs from older ones (`src/proxy.ts` replaces middleware, `next/root-params`, `error.tsx` receives `retry`); check `node_modules/next/dist/docs/` before relying on memory.

**Page composition.** `app/[locale]/page.tsx` stacks `components/sections/*`. Each section's own pieces live in `components/<section>/`, app chrome in `components/layout/`, and shadcn primitives in `components/ui/` (built on Base UI, not Radix: use `render={...}`, not `asChild`).

**i18n (next-intl).** `app/[locale]/layout.tsx` is the root layout; there is no `app/layout.tsx`. `i18n/request.ts` reads the locale from root params. Use `Link` / `useRouter` / `usePathname` from `@/i18n/navigation`, not from `next/*`.

**Content vs. copy.** UI strings live in `messages/{es,en}.json` (keep keys in sync). Site data lives in `src/content/`:
- `hero.ts` is the single source for name, CV paths and social links / email (`socials.ts` derives from it).
- A project spans two files: language-neutral data in `projects/data.ts` and per-locale text in `projects/copy.ts`, merged and validated by Zod (`projects/schema.ts`, which caps title, description and tech count).
- A project's `tech` entries are ids from `stack.ts`, or `{ name }` for tools not listed there.

**Section navigation.** Three pieces share state through `lib/hash.ts`: `lib/hooks/use-section.ts` (IntersectionObserver that highlights the navbar and syncs the URL hash), `layout/hash-scroll.tsx` (intercepts same-page anchor clicks and smooth-scrolls, suppressing hash updates for sections passed on the way) and `layout/language-switcher.tsx` (preserves the hash). A new section needs its id in `SECTION_IDS` and in the link lists of the navbar and footer.

**Contact form.** `lib/schemas/contact.ts` is validated on both client and server. Zod messages are translation keys (`Contact.errors.<key>`), and `actions/contact.ts` returns codes that the client maps to `Contact.toast.error.<code>`. The `website` field is a honeypot; there is no rate limiting.

**SEO.** Absolute URLs come from `lib/site.ts`, used by the layout metadata, `sitemap.ts` and `robots.ts`.

## Styling

Tailwind v4, configured entirely in `app/globals.css` (no config file).

- Color tokens are CSS variables defined for `:root` and `.dark`. Unknown utility or variable names fail silently, so use ones declared in `@theme`.
- Fonts: `font-title` (Bitcount), `font-heading` (Geist Mono), `font-text` (Geist). The base layer already applies them to `h1`-`h3`, `p`, `a` and `span`.
- `.btn` is unlayered CSS, so it beats Tailwind utilities on the same property. Size it through `--btn-px`, `--btn-fs` and `--btn-icon`.
- The page has one fixed background (`layout/backdrop.tsx`); sections stay transparent. `.spotlight` cards and the backdrop read `--glow-x` / `--glow-y`, set through `lib/pointer-glow.ts`.
- `--highlight` is the cyan accent; primary calls to action use `.btn-primary`. Section headings use `layout/section-title.tsx`.
- Animations must respect reduced motion (`MotionConfig reducedMotion="user"`, `motion-safe:` or a media query).

Code comments are written in Spanish.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
