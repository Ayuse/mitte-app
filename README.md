# Mitte App

Next.js dashboard + `Connect Mitte` showcase. Ships with an in-memory mock API at `/api/v1/*` so you can run the whole thing locally without a real backend.

## Quick start

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Routes

| Route | What |
| --- | --- |
| `/` | Dashboard sidebar — animated, expand/collapse, dark/light theme. |
| `/connect-mitte` | Showcase of how agents connect to Mitte (CLI, MCP, skills). |
| `/api/v1/*` | Mock REST API consumed by the `@mitte/cli`, `@mitte/mcp`, and downstream clients. |

## Going production-ready

The mock API lives in [`src/lib/mitte-api/store.ts`](./src/lib/mitte-api/store.ts). It's already self-contained and stateless (job and soul IDs encode their own state, so the routes survive serverless cold starts).

To wire a real backend:

1. Replace the body of `src/lib/mitte-api/store.ts` with calls to your real database / generation pipeline. The exported function signatures (`listModels`, `createJob`, `getJob`, `issueToken`, `lookupToken`, `createSoulId`, `getSoulId`, `createUpload`) are the contract.
2. Or strip the routes entirely and have the [`mitte-toolkit`](https://github.com/your-org/mitte-toolkit) clients point `MITTE_API_URL` directly at the real service.

The route handlers under `src/app/api/v1/` don't need to change either way.

## Project layout

```
src/
├── app/
│   ├── page.tsx              # Dashboard sidebar (homepage)
│   ├── connect-mitte/
│   ├── api/v1/               # Mock REST API
│   └── layout.tsx
├── components/
│   ├── dashboard-sidebar/
│   ├── connect-mitte/
│   └── animated-sidebar/
├── lib/mitte-api/            # Swap point for a real backend
└── utils/helpers.ts          # `cn()` helper
```

## License

MIT.
