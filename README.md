# Roman Atlas — romanailabs.com

Zero-build static portfolio for **RomanAILabs**, hosted with GitHub Pages at
[romanailabs.com](https://romanailabs.com/).

The layout and design system are copied from the local `romanailabs-site/site`
folder (Swiss / industrial telemetry style, dark default with light override).
Content is deliberately API-first and fluff-free: model access goes through
any OpenAI-compatible API you configure — no provider is bundled, named, or
required; local state and tooling stay small and inspectable.

## Structure

```text
.
├── index.html              # hero, API-first thesis, status roadmap, project matrix, receipts, field notes
├── projects/               # 10 dossiers: sshmesh, CPU++, RomanChat, MeshLedger, MeshHook,
│                           #   TetraMesh, Tetra, PRootADB, Linumac, SshQuiet
├── notes/                  # 4 field notes
├── styles.css              # copied design system, no external fonts
├── app.js                  # theme, mobile nav, filters, copy buttons, UTC clock (no relay code)
├── theme-init.js           # pre-paint theme
├── favicon.svg
├── 404.html                # relative paths so it works under a project subpath and the custom domain
├── robots.txt · sitemap.xml
├── CNAME                   # romanailabs.com
├── .nojekyll
└── README.md
```

## Honesty rules

- **Inference is API-based and vendor-neutral.** Any OpenAI-compatible
  endpoint can be configured via environment variables. No provider is bundled,
  named, or affiliated with this site. Ollama is optional if a local server
  exists; it is not required or assumed.
- **Local means state and tooling.** IndexedDB, SQLite, files, and small helper
  binaries — not local LLM inference.
- **No invented numbers.** Measured results keep their host, command, date, and
  caveat. Unrun checks are marked `prototype`; `planned` and `paused` are
  reserved.
- **No dead help widget.** The Go relay and `help-widget.js` are not bundled in
  this static GitHub Pages repo.

## Local preview

```sh
python3 -m http.server 8000
# open http://localhost:8000/
```

## Domain wiring

`CNAME` contains `romanailabs.com`. For GitHub Pages to serve the apex domain
and `www`, set these DNS records at the registrar/DNS host (currently
`ns1.dns-parking.com` / `ns2.dns-parking.com`):

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |
| CNAME | `www` | `roman-ai-labs.github.io` |

Remove the old apex AAAA (`fd10:aec2:5dae::`) and the old `www` CNAME to
`*.cfargotunnel.com`. In the GitHub repository settings → Pages, confirm the
custom domain is `romanailabs.com` and enable **Enforce HTTPS** once the
certificate is issued.
