# Palette Press

Palette Press is a browser-based brand kit generator. Start with a short business description or a preset, optionally add your brand name, and generate a first direction for your visual identity.

**[Try the live app](https://palette-press.gagianohenry.workers.dev/)**

## What it does

- **Logo directions:** Preview four vector concepts and copy or download them as SVGs.
- **Colour palettes:** Compare four schemes, copy hex codes, and export CSS custom properties.
- **Typography:** Try curated font pairings with editable type specimens.
- **Social previews:** Preview square, story, carousel and banner layouts, and copy draft captions.
- **Save and export:** Save kits in your browser, download the kit as JSON, or open the print view to save a PDF.

Generation uses local rules and templates, so it doesn't require an account, an LLM API key, or a server-side generation call. Kits are a starting point: review spelling, contrast, and copy before publishing.

## Run locally

Built with React, TypeScript, Vite, and Tailwind CSS. This repository uses pnpm.

```bash
git clone https://github.com/HenryG-code/palette-press.git
cd palette-press
pnpm install
pnpm dev
```

Open the local URL printed by Vite. Run `pnpm lint` to check the code and `pnpm build` to create a production build.

## License

[Apache License 2.0](LICENSE).
