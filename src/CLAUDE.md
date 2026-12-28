# src: the app

- No build step, no npm dependencies, plain scripts sharing globals. The order of loading matters: later files replace functions of earlier ones, above all those in `caasi-core.js` and `caasi-ui.js`. Find the live version in the table in `docs/architecture.md` section 2.
- `index.html` holds the markup of both editions; `parent.html` reuses its DOM.
- UI text needs English and Chinese. Kids default to English, parents to Chinese.
- Paths in the scripts are relative to the page, not to the script: `./chad/…`.
- After using a new Tailwind class or Lucide icon run `node tools/vendor.mjs`. `core/vendor.css` and `core/caasi-vendor.js` are generated.
- A new `caasi-*.js` goes into `sw.js`, `parent.html`, and `index.html` if the Kid Edition needs it.
- `prefers-reduced-motion` must not change the app.
