# AI Use Log

## Project
- **Topic:** Beginner crochet
- **App name:** Loop & Learn
- **Stack:** Plain HTML, CSS, Bootstrap 5, vanilla JavaScript
- **Hosting target:** GitHub Pages repository subpath

## Major generated work

| Date | AI-generated item | Prompt/request leading to it | Human review needed |
|---|---|---|---|
| 2026-12-03 | Project structure and implementation plan | Plan a five-page crochet multimedia PWA before writing code | Confirmed app name and “Proceed” |
| 2026-12-03 | Shared custom CSS and Bootstrap layout | Create shared responsive layout, navbar, cards, buttons, and brand styling | Review colors and typography |
| 2026-12-03 | Home and four instructional pages | Build Home, Getting Started, Tutorial, Practice, and Tips & Resources | Verify crochet wording and accuracy |
| 2026-12-03 | Original SVG logo | Create a consistent Loop & Learn crochet brand identity | Replace if desired |
| 2026-12-03 | Original starting-loop, chain-stitch, stitch comparison, and annotated anatomy illustrations | Create at least three instructional illustrations plus an annotated diagram | Review factual clarity |
| 2026-12-03 | Video/audio placeholders and WebVTT captions | Add placeholder `<video>` and `<audio>` slots with fallback text | Supply original media |
| 2026-12-03 | Working quiz, checklist, and image gallery | Add interactive practice elements with feedback and progress | Test in a browser |
| 2026-12-03 | Manifest, service worker, offline page, and icon generator | Configure installability and offline caching using relative GitHub Pages paths | Add real media and test in Chrome |

## Reflection prompts

- The **manifest** describes the app name, colors, relative start location, standalone display mode, and icons.
- The **service worker** is a background script that controls fetched resources. It precaches important pages and assets during install, serves cached content when possible, and shows `offline.html` for navigation without network access.
- The **relative paths** matter because GitHub Pages serves the project from `/repository-name/`, not from the domain root.
- The **checklist** stores progress in `localStorage`, so the browser can remember selections on the same device.
- The **quiz** checks a selected answer and immediately shows whether it is correct or incorrect, with an explanation.

## AI-created assets that still need human approval
- Crochet terminology and instructional sequence
- Logo and all four illustrations
- Demo video timing and factual accuracy
- Captions and narration
- Any final photos added to the project
