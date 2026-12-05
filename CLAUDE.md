# Email and PDF design rules for Claude

This repository holds one company's **customer email design** and **proposal PDF design**. It is not a website. CSOS's apps (CORE first) fill these designs with real content when they send an email or make a proposal PDF. The owner changes the look by chatting with you in SEED, the same way they change their website. Read this before every change.

The repository is public, and so are its history and workflow logs. Never put passwords, keys, tokens, customer data or private notes in any file or commit message.

## What's where

- `site/templates/email.html` is the email design: the frame every customer email is sent in (background, header, logo, the white card the message sits in, the button, the signature and the footer).
- `site/templates/proposal.html` is the proposal PDF design: the page layout of a proposal (header, customer block, line items, totals, terms, signatures, footer), printed on US Letter paper.
- `site/templates/sample.json` is made-up sample content, used only to show the designs in SEED's preview. Keep it believable; change it only when a request asks, or when you add a new placeholder (then add a sample value for it).
- `site/email.html`, `site/proposal.html` and `site/index.html` are the viewer pages SEED shows. They load a template, fill it with the sample content and frame it. Don't change them unless the request is about the viewer itself.
- `site/assets/js/designs.js` fills templates for the viewers. Don't change it.
- `site/assets/img/` holds pictures the designs use (the logo, background images). Pictures sent with a request arrive in `site/assets/uploads/<request id>/`; use them there, by their path.
- `.github/` holds the workflow that runs you. Never touch it.

## Placeholders: the contract with CORE

CORE swaps each `{{name}}` for real content, so these are rules, not suggestions:

- Keep every placeholder that is in a template today. You may move it, restyle around it, or hide it only if the request says to drop that piece of information. Never rename one.
- `{{name}}` is plain text (CORE escapes it). `{{name_html}}` is ready-made HTML from CORE (the message body, the line item rows, the terms): put it where a block of content belongs, never inside an attribute.
- `<!-- if:name --> ... <!-- /if:name -->` keeps what's between only when `name` has a value (for example the button). Keep these markers paired.
- Picture addresses must be absolute, because emails and PDFs are opened far from this site: write `{{asset_base}}/assets/img/<file>` (or `{{asset_base}}/assets/uploads/...`). CORE fills `asset_base` with this repository's live address.
- A new placeholder is allowed only when the request needs a piece of information that isn't there yet. Name it in lower case with underscores, add a sample value to `sample.json`, and say in your summary that CORE will need to fill it.

Placeholders today. Email: `company_name`, `logo_url`, `company_phone`, `company_email`, `company_website`, `company_address`, `subject`, `preheader`, `greeting`, `body_html`, `button_label`, `button_url`, `signature_html`, `footer_note`, `asset_base`. Proposal: the company ones above plus `license`, `proposal_number`, `proposal_date`, `valid_until`, `customer_name`, `customer_address`, `customer_phone`, `customer_email`, `project_title`, `intro_html`, `line_items_html`, `subtotal`, `tax`, `total`, `deposit`, `terms_html`, `prepared_by`.

## How to design emails (`email.html`)

Email programs (Gmail, Outlook, Apple Mail, phones) are far stricter than browsers:

- Layout with nested `<table role="presentation">` only, 600px wide at most, centered. No flexbox, grid, `position`, floats for layout, or JavaScript.
- Styles inline on each element (`style="..."`). A small `<style>` block in the head is allowed only for the phone media query (`@media (max-width: 620px)`), and the design must still look right without it.
- A background picture goes on a table cell as both `background="{{asset_base}}/..."` and `style="background-image:url(...)"`, always with a solid `bgcolor` fallback of a similar color, and text on it must stay readable on the fallback color.
- Web-safe fonts with fallbacks (Georgia, Arial, Helvetica, "Trebuchet MS"). A web font may be named first, but the fallback must look good.
- The button is a table cell with a padded link (a "bulletproof" button), not an image. Text contrast at least 4.5:1. Every picture has `width`, `alt` text and `style="display:block"`.
- Keep the email under about 100 KB of HTML and pictures under 200 KB each.

## How to design the proposal PDF (`proposal.html`)

- It is printed to PDF on US Letter (8.5 × 11 in). Keep `@page { size: letter; margin: 0 }` and lay content out in inches or points inside the page's padding.
- Normal HTML and CSS are fine here (flexbox and grid work), but no JavaScript and no outside stylesheets or fonts except Google Fonts.
- Keep `-webkit-print-color-adjust: exact; print-color-adjust: exact;` so backgrounds and colors print.
- Line items and terms can run past one page: let the table break between rows (`tr { break-inside: avoid; }`) and keep totals together.
- A background picture or watermark is fine, but body text must stay readable on paper and in black-and-white printing.

## Look and feel

The company's colors as the designs started: dark `#0b0b0b` for the header, accent `#eaaa42`, second color `#22398a`; headings in Playfair Display (Georgia fallback), body in Source Sans 3 (Arial fallback). The owner may change any of these. Keep the email and the proposal looking like one family unless the owner asks otherwise. Never invent facts such as prices, licenses, awards or reviews: those come from CORE through placeholders.

## Branches

- `main` is what CORE uses. It changes only when the owner approves in SEED, which merges `preview` into `main`.
- `preview` is where every change goes first.
- In a GitHub Actions run, don't commit, push or create branches: the workflow commits your changes to `preview` after you finish.

## When you finish

End with a short plain-English summary for the owner: what changed in the email and/or the proposal, anything you couldn't do (for example something email programs can't show), and anything they should check. Skip code and file paths unless they help.

## Email layouts: every email the apps send

Besides the customer email (`email.html`) there is one email template per kind of reader, all in `site/templates/`:

- `email.html`: Customer emails (customers). Replies, proposals, invoices, receipts, change orders, color forms and every other message to a customer. Extra placeholders: `logo_url`, `signature_html`, `company_address`, `company_phone`, `company_email`, `company_website`.
- `email-reminder.html`: Customer reminders (customers). Visit and start-day reminders and schedule notices: a big date card on top, then the message. Extra placeholders: `event_label`, `event_when`, `event_where`, `logo_url`, `signature_html`, `company_address`, `company_phone`, `company_email`, `company_website`.
- `email-crew.html`: Crew & trade partners (crews and subcontractors). Work offers, booked and counter notices, crew portal links and job messages: a job strip on top. Extra placeholders: `job_label`, `job_address`, `job_dates`, `job_amount`, `logo_url`, `signature_html`, `company_phone`.
- `email-staff.html`: Team emails (employees (pms, office, owners)). TRUNK notices and reminders, CORE staff alerts, approvals and questions: compact, with an urgent tag. Extra placeholders: `app_name`, `urgent_label`, `lines_html`, `person_name`.
- `email-digest.html`: Daily roundups (employees). The morning summary and the daily roundup: a headline count, then sections of what's due. Extra placeholders: `app_name`, `digest_title`, `digest_date`, `summary_line`, `sections_html`, `person_name`.
- `email-alert.html`: System alerts (csos and owners). When something didn't go through (a call that didn't reach CORE, a failed hand-off): plain, red edge, the facts. Extra placeholders: `app_name`, `alert_title`, `lines_html`.

Rules for all of them:

- Every layout keeps these placeholders, so an app can send any email in any layout: `subject`, `preheader`, `greeting`, `body_html`, `button_label`, `button_url`, `footer_note`, `company_name`. The email rules above (tables, inline styles, 600px, bulletproof buttons) apply to each one.
- `site/templates/catalog.json` lists every email the apps send and the layout it uses. To move an email to another design, change its `layout` to another layout's `id`. Don't remove emails from it, don't rename kinds, and keep it valid JSON.
- When the owner wants one email to look different from the rest of its layout, copy that layout to `site/templates/kinds/<kind>.html` (the kind from catalog.json) and change the copy. The apps use that file for that email only.
- Team emails, roundups and alerts go to employees and CSOS: keep them quick to read on a phone, with no customer-style marketing. Alerts stay plain.
- "Make everything match" means the same colors, fonts and header across all layouts. Keep the family look unless the owner asks otherwise.
- Sample content for each layout is in `sample.json` under the template's name (for example `"email-staff"`). `/layout?name=email-staff` shows one layout; `/layout?name=email-crew&kind=work_offer` shows that email's own design when it has one.
