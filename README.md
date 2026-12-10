# Vladyslav Kutuzov — Portfolio

A multi-page portfolio site built with **Vite + TypeScript** (vanilla TS, no backend).

## Pages

- **Home** — hero, key stats, previews
- **About** — bio, skills
- **Achievements** — metrics, awards, certifications
- **Experience** — timeline (incl. Snap Inc. / Snapchat)
- **Contact** — info panel + `mailto:` contact form

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

Routing is hash-based (`#/`, `#/about`, …), so the static build works on any host without server config. All content lives in `src/data.ts`.