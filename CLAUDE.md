# CLAUDE.md: OrgVolution website

## Goal
This site (orgvolution.org) will replace https://orgvolution.de/. Change this repository only; use orgvolution.de as reference.

## Structure
- Static HTML; the generated pages are committed, so hosting needs no build. Open the files directly in a browser.
- German: `<page>.html`. English: `en-<page>.html`. Always change both in the same PR.
- Shared styles: `css/fonts.css`, `css/base.css`, `css/chrome.css` (the home pages don't load `base.css`). Page-specific styles stay inline.
- Header and footer: edit only in `partials/`, then run `python3 tools/build.py` and commit the changed pages. `--check` verifies they are current.
- After changing `css/chrome.css` or `js/nav.js`, also run `python3 tools/build.py`: it updates the `?v=` number on their links so browsers drop the cached copy.
- Per-page values (active menu item, language link, logo) are in `tools/pages.json`.
- `js/consent.js`: cookie banner and Google tags. Google services load only after consent.
- `img/` pictures (`team/`, `logos/`, `kunden/`, `articles/`, `events/`, `videos/`, `stations/`), `fonts/` Quicksand (self-hosted).
- `workshop-vorlage.html` is an unlinked template.

## Design
- Source of truth: Drive folder "Logo und Design"
  https://drive.google.com/drive/folders/1IUppl9GBFmAupa_A2cfgDrSBgLWxYePs
- Default to the colours of https://orgvolution.de/ only: Wald `#052D1C`, Helios yellow `#FFB108` (.de renders `#F7B035`), pale cream `#FAF9E5`, pale yellow `#FDEFD1`, white and neutral greys.
- Quelle `#93B6EE`, Malve `#541A5A` and Lichtung `#E6E179` are not defaults. If one would clearly work better, suggest it as an option and wait for a yes.
- Use the CSS variables in `:root` (`--wald`, `--helios`, `--ink`, `--muted`, `--line`, ...) instead of new hex values.
- Font: Quicksand. Desktop layout mainly starts at 900px.

## Language
- German: address the reader as "du". Gender-inclusive with a colon (e.g. "Praktiker:innen").
- English: British spelling, gender-inclusive wording.

## Pictures
- Source: https://drive.google.com/drive/folders/1P2luzJjmRnC_XQ5xss4VCUzV00jd-Srg
- Prefer the most recent pictures. Use older ones only if none of the recent set fits.
- Never hotlink Drive. Copy the picture into `img/`, resize and compress it, use a lowercase hyphenated file name.
- Add `alt` text in the page's language.
- When exchanging a picture, replace it everywhere it is used, not only on the page named. `git grep` the old file name across all `*.html` (DE and `en-` twins, home page cards, workshop previews and overview tiles) before editing, and list the places changed in the PR.

## Working efficiently
- Search first (`grep -n`), then read only the matching lines. Never load all pages.

## Workflow
- Backlog: Trello board "Website Redesign".
- One branch and one PR per change. Never push to `main` directly.
- Test DE and EN at 1440px and 390px: no console errors, no horizontal overflow.
- Add the PR link and an easy-to-check preview to the Trello card.
- Any colleague can approve a PR. Merge only approved PRs.
- A person moving a card to "Live" is the approval to merge its PRs and deploy. Claude never moves cards to "Live" itself. For any other deployment, ask Jacques first.
- The deployment URL is in the Claude Project instructions. Never write it into this repository, Trello or website content.
