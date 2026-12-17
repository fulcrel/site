# Fulcrel Site (`fulcrel.com`)

Static official website for the [Fulcrel](https://github.com/fulcrel) open-source organization, hosting:

- `/` — Fulcrel organization home (EN / 中文)
- `/breso` — [Breso](https://github.com/fulcrel/breso) product page (pure-Rust GPU desktop workspace for CLI coding agents)
- `/vettia` — [Vettia](https://github.com/fulcrel/vettia) product page + zero-backend interactive 40/40/20 evaluation workbench demo
- `/mindskill` — [Mindskill](https://github.com/fulcrel/mindskill) product page

## Development & Cloudflare Pages Deploy

```bash
pnpm install
pnpm dev         # http://127.0.0.1:5190
pnpm build       # tsc --noEmit && vite build -> dist/
pnpm deploy:cf   # Deploy dist/ to Cloudflare Pages project "fulcrel"
```
