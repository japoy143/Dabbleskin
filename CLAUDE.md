# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Single-page marketing landing page for a lotion brand. Vite + React 19 + TypeScript, no router. Deploy target not decided yet.

## Commands

- `npm run dev`: dev server
- `npm run lint`: ESLint
- `npm run build`: `tsc -b` then `vite build`. This is the type-check, since there is no separate typecheck script.
- `npm run format`: Prettier (a hook in `.claude/settings.json` also formats every file Claude edits)
- There is no test runner. Check changes with lint and build (see `/verify`).

## Conventions

- Style with Tailwind CSS v4 utility classes only. It is set up through `@tailwindcss/vite` and `src/index.css` (`@import 'tailwindcss'`). There is no `tailwind.config.js`: put theme tokens in `src/index.css` with `@theme`. Don't add new `.css` files.
- `src/App.css` and the demo content in `App.tsx` are leftover Vite template code. Replace them rather than building on them.
- Prettier style: no semicolons, single quotes, trailing commas. Tailwind classes are sorted automatically by `prettier-plugin-tailwindcss`.

## TypeScript gotchas

- `verbatimModuleSyntax` is on: type-only imports must use `import type`.
- `noUnusedLocals` / `noUnusedParameters` are on: unused variables fail `npm run build`.
- `erasableSyntaxOnly` is on: no `enum`, `namespace`, or constructor parameter properties. Use union types or `as const` objects instead.
