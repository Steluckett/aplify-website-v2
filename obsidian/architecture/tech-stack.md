---
tags: [architecture, stable]
updated: 2026-08-04
---

# Tech Stack

Every dependency in `package.json`, what it does, and why it is here.
Package name: `evolve` · version `0.1.0` · private. (Renamed off the
`next16-claude-starter` starter it is built from — see [[README]].)

## Core framework

| Package | Version | Role |
|---------|---------|------|
| `next` | `16.2.0` | App Router framework. ⚠️ See warning below. |
| `react` / `react-dom` | `19.2.4` | UI runtime |
| `typescript` | `^5` | Type system — `any` is banned |

> [!warning] This is not the Next.js you may know
> `AGENTS.md` warns: APIs, conventions, and file structure may differ from older
> Next.js knowledge. Always check [[routing]] before writing routing code, and
> heed deprecation notices.

## Styling

| Package | Version | Role |
|---------|---------|------|
| `tailwindcss` | `^4` | Utility CSS — **no `tailwind.config.js`** |
| `@tailwindcss/postcss` | `^4` | PostCSS integration |

Tailwind v4 is configured entirely in `src/app/globals.css` via `@theme inline`.
See [[design-system]].

## Animation (the heart of the starter)

| Package | Version | Role |
|---------|---------|------|
| `@react-spring/web` | `^10.0.3` | Spring physics — drives **all** motion |
| `lucide-react` | `^1.92.0` | The CRISP pages' one icon set (added 2026-12-15). Tree-shaken named imports; see [[crisp-option]] |
| `openai` | latest | Server-only: the model call behind "Ask Aplify" (`app/api/ask`, added 2026-12-15). Never imported by client code; see [[crisp-option]] |
| `spring-text-engine` | `^0.1.5` | Scroll-aware spring text animation |

No `framer-motion`, no CSS transitions/keyframes. See [[animation-system]] and
[[text-engine]]. ADR: [[decisions-log]] ADR-0002.

## Scroll & state

| Package | Version | Role |
|---------|---------|------|
| `lenis` | `^1.3.19` | Smooth scrolling |
| `zustand` | `^5.0.12` | Lightweight global state (scroll store) |
| `resize-observer-polyfill` | `^1.5.1` | ResizeObserver fallback for animation hooks |
| `zod` | `^4.4.3` | Schema validation — env (`src/env.ts`) + API payloads. See [[api-architecture]] |

See [[smooth-scroll]] and [[data-flow]].

## 3D

| Package | Version | Role |
|---------|---------|------|
| `three` | `^0.185.1` | WebGL renderer for the hero point cloud, plus `examples/jsm/postprocessing` (`EffectComposer`, `UnrealBloomPass`, `OutputPass`) for the glow |
| `@types/three` | `^0.185.3` | Type definitions (dev) |

Used **without** `@react-three/fiber` on purpose: R3F brings its own render
loop, and this project already has one shared app-wide ticker that the scene
must join (ADR-0009). The scene is a `"use client"` leaf behind
`dynamic(..., { ssr: false })`, so `three` stays in its own ~516 KB chunk that
the prerendered HTML never references. See [[optimize-3d-scene]] and
[[decisions-log]] ADR-0020.

## Misc

No miscellaneous runtime dependencies. Cookie consent is an in-house component
(`src/components/common/Cookie/`) built on Zustand + `@react-spring/web` — the
former `react-cookie-consent` package was removed. See [[components/common]].

## Tooling

| Package | Role |
|---------|------|
| `eslint` `^9` + `eslint-config-next` | Linting — run `yarn lint` before commits |
| `@types/*` | Type definitions for node/react |

## Scripts

```bash
yarn dev      # next dev — local development
yarn build    # next build — production build
yarn start    # next start — serve production build
yarn lint     # eslint
```

Package manager: **Yarn** (`yarn.lock` is committed).

## Not yet in the stack

Auth, database/ORM, payments, i18n, data-fetching libraries. The original starter
spec listed these as "add as needed" placeholders. Document them here when adopted,
and add an ADR to [[decisions-log]].

## Related

[[system-overview]] · [[folder-structure]]
