# Crown City Exteriors: email and proposal designs

The customer email frame and the proposal PDF layout for Crown City Exteriors, edited by chatting with Claude in SEED (Websites, then "Crown City Exteriors · Emails & PDFs"). Cloudflare Pages serves `site/` so SEED can show the designs.

| Branch | Serves |
| --- | --- |
| `main` | The designs CORE uses (crown-city-exteriors-designs.pages.dev) |
| `preview` | preview.crown-city-exteriors-designs.pages.dev, changes waiting for approval |

- `site/templates/email.html` and `site/templates/proposal.html` are the designs, with `{{placeholders}}` CORE fills.
- `site/templates/sample.json` is made-up content for the preview only.
- Rules for Claude are in `CLAUDE.md`. Shared workflows live in `Contractor-SOS/site-tools`.

This repo is public: never commit passwords, API keys, tokens or customer data.
