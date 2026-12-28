# Roman Atlas

Zero-build static portfolio for **RomanAILabs** — local-first orchestration, fail-closed security, and hardware/software leverage.

The site is pure HTML, CSS, and a small amount of vanilla JavaScript. There is no package manager, bundler, framework, external font, or CDN dependency. All internal links and asset paths are relative so the site works cleanly from a GitHub Pages project subpath such as `/roman-atlas/`.

## Structure

```text
.
├── index.html                  # Thesis header, status roadmap, 01–04 expandable atlas cards
├── pages/
│   ├── tetramesh.html          # TetraMesh stub
│   ├── sshquiet.html           # SshQuiet stub
│   └── romanchat.html          # RomanChat stub
├── assets/
│   ├── styles.css              # All styling; no external imports
│   ├── app.js                  # Expand/collapse all + open card from URL hash
│   └── favicon.svg
├── .nojekyll                   # Serve static files as-is on GitHub Pages
└── README.md
```

## Local preview

Serve the repository root with any static file server:

```sh
python3 -m http.server 8000
# open http://localhost:8000/
```

To verify the GitHub Pages subpath behavior, serve the parent directory and open `http://localhost:8000/roman-atlas/`.

## Editing rules

- **Statuses are blunt:** use only `live`, `prototype`, `planned`, or `paused`, and say what exists in the repository rather than what is aspirational.
- **No invented numbers:** every measured result stays as a clearly marked placeholder such as `[MEASURED SPEEDUP — PENDING]` until a captured run exists with command, commit SHA, hardware/OS/arch, raw output or digest check, and run date.
- **Progressive disclosure:** section cards are native `<details>` elements, so they work with JavaScript disabled. `assets/app.js` only adds expand/collapse-all and hash deep-linking.
- **Relative paths only:** use `./assets/...` and `./pages/...` from the root, and `../assets/...` and `../index.html` from `pages/`.
