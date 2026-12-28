# Edition Signal Release Journal
**An original typographic release ledger with a working local version comparison bench.**

![Original navy-and-vermillion edition proof sheets](site/assets/cover.svg)

Four imaginary editions and fourteen original sample change notes comprise a chronological release journal. The local comparison desk exposes exactly which edition records are traversed, independent feature/fix/improvement counts and the category-filtered list. It deliberately separates a version interval from visible filtering and forward/reverse reading. Nothing upgrades, installs, releases or rolls back software. Every edition and change is fictional.

## Contents
- [Edition journal](#edition-journal)
- [Run and edit](#run-and-edit)
- [Interval contract](#interval-contract)
- [Accessibility and privacy](#accessibility-and-privacy)
- [Verification and deployment](#verification-and-deployment)
- [Provenance](#provenance)

## Edition journal
| Fictional edition | Original title | Features | Fixes | Improvements |
| --- | --- | ---: | ---: | ---: |
| 0.1 | First impression | 2 | 0 | 1 |
| 0.2 | A second register | 1 | 1 | 1 |
| 0.3 | The proof expands | 2 | 1 | 2 |
| 0.4 | A final impression | 1 | 2 | 0 |

![Original Edition 0.2 proof mark](site/assets/two.svg)

The design uses off-white proof stock, disciplined navy typography, vermillion marks and an original four-plate issue spine. The static archive includes each fictional edition and detailed change notes; the bench's actual native controls, interval markers and ordered result rows make it a usable comparison workspace rather than a generic static release card design.

## Run and edit
Python 3 produces deterministic static pages and original SVGs; Node.js runs independent model and actual app synthetic DOM checks. No dependency installation or bundler needed.
```sh
python3 tools/build.py
python3 tools/verify.py
node tools/model-check.mjs
node tools/interaction-check.mjs
python3 tools/preview-check.py
```
To verify real Chrome, set BROWSER to an already installed executable and run `node tools/browser-check.mjs site`. Use an HTTP server for generated paths and modules, not file://. Loopback fixture verifies actual file and content-versioned URL bytes.
Read [Editor](docs/EDITOR.md), [Design](docs/DESIGN.md), [Interaction](docs/INTERACTION.md), [Accessibility](docs/ACCESSIBILITY.md), [Testing](docs/TESTING.md), [SEO](docs/SEO.md) and [Deployment](docs/DEPLOYMENT.md).

## Interval contract
```mermaid
flowchart LR
    From[From edition] --> Interval[Lower endpoint excluded; upper included]
    To[To edition] --> Interval
    Interval --> Direction[Forward / reverse / same]
    Direction --> Traversed[Ordered edition records]
    Traversed --> Counts[All category totals]
    Traversed --> Filter[Independent category filter]
    Filter --> Rows[Actual ordered visible rows]
    Counts --> Receipt[Exact visible metrics]
    Rows --> Receipt
    Swap[Swap endpoints] --> Direction
```
The fixed record order is 0.1,0.2,0.3,0.4. Given endpoints, exclude the lower and include the upper; equal endpoints traverse nothing. In reverse, the same interval is read newest edition first, with authored note order preserved inside each edition. Default 0.1→0.4 traverses 0.2,0.3,0.4 and shows 11 changes: four features, four fixes and three improvements. Filter Fix shows four rows while all totals remain identical. Swap 0.4→0.1 keeps that interval and filter, but displays newer records first. For 0.3→0.4, all three notes (one feature/two fixes) count; improvement filter has zero visible matches, distinct from an equal-endpoint empty interval. Reset restores original endpoints and all categories. This is a finite synthetic comparison, not Semantic Versioning arithmetic or software rollback.

## Accessibility and privacy
Native selects support independent endpoints and filtering; actual Swap and Reset buttons have visible focus and work without pointer dragging. Each issue marker explicitly says From/To and Included/Excluded. The textual ordered list gives version/category/note independently of the proof marks, and current direction, interval and category receipts are textual. The empty-interval and no-match cases are explicit. Mobile navigation supports Escape and focus return; aesthetic hover respects reduced motion. No accounts, credentials, real product data, storage, analytics, newsletter, API, downloads, uploads, contact or other external action. Known from/to query parameters select fictional values only.

## Verification and deployment
Local static/determinism checks: 10 pages, 9 canonical routes, 127 local references, 6 original SVGs. Independent exhaustive 64 endpoint/category cases and 768 independent control transitions, exact data parity, swap and empty boundaries pass. Actual app synthetic DOM verifies visible receipt, marker state, DOM order, filter, reverse and empty/reset. Actual loopback HTTP matches 22 generated files and 3 content-versioned resource URLs. Genuine hosted Chrome fixture visits all routes at three widths and both motion modes, exercises native keyboard Space swap, endpoint/filter selection, pointer reset, touch swap/reset, exact resource keys, marker text and unique visible receipts. Local Chrome was unavailable, but actual hosted Chrome and deployment passed at exact main `a3c8e8b60e4fa061f63bcebfcbef507920822ba2`: [Verify](https://github.com/brajesh31-dev/edition-signal-release-journal/actions/runs/52379843939), [Pages](https://github.com/brajesh31-dev/edition-signal-release-journal/actions/runs/52379844075), [CodeQL](https://github.com/brajesh31-dev/edition-signal-release-journal/actions/runs/52379843922). An independent live homepage and [comparison bench](https://brajesh31-dev.github.io/edition-signal-release-journal/bench/) observation confirmed default 11 total, filter Fix four visible with unchanged totals, keyboard Space swap reversing actual edition row order, equal-endpoint zero and reset. Broad independent direct public route/asset byte comparison and custom404 remained deferred due to host environment policy; no claim is made that those were independently verified publicly. See [Testing](docs/TESTING.md) for point-in-time evidence. No registry, release or license claim.

## Provenance
[NOTICE.md](NOTICE.md) documents original work and sole high-level conceptual reference: [Framer's official public Changelog template listing](https://www.framer.com/marketplace/templates/changelog-website/). Chronological release-log concept only; no copied layout, source, text, asset or purchased/downloaded template. Independent plain HTML/CSS/JavaScript, not native Framer. This is a private draft with no license grant.
