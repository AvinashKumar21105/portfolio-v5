# Portfolio V5 — Engineering Studio

An upgraded version of V3, retaining React 19 + Vite, the existing project and certification content, two résumé PDFs, theme controls, and contact links.

## Run locally (Windows Git Bash / PowerShell)

1. Extract the ZIP into its own folder. The archive contains `package.json` directly at its root (no extra nested project folder).
2. Open that folder in VS Code. Run `ls` and confirm that `package.json`, `package-lock.json`, `src` and `public` are visible.
3. Use Node 22.12+ (Node 22 recommended).

```sh
npm install
npm run dev
```

Open the URL shown by Vite. To create a production build: `npm run build`. To preview it: `npm run preview`.

## V5 — four approved additions

- Premium pointer effects: mouse-following spotlight, localized card glow, subtle tilt and magnetic primary/resume buttons. Fine mouse pointers only; disabled with the existing Motion toggle and default reduced-motion preference. No custom cursor or heavy libraries.
- Interactive career journey: click 2023–2027 milestones or use the arrow controls / keyboard; original experience entries are retained, and a vertical rail lights up with scroll progress. Tata Technologies is still incoming.
- Certificate gallery: three featured credential cards and all existing credentials; modal details with issue dates for the five dated résumé credentials, and original source links for every item. Drive and direct PDF sources can be loaded in an optional iframe; some hosts may require access or block embedding. Decorative covers are not original certificate scans. No external certificate asset is fetched until the visitor requests a preview or opens a source.
- Mini AK: retains the same illustrated character, vertical scrolling, hover greeting, touch tap, and hide/restore. Adds welcome/goodbye waves, idle blink/stretch, project guide messages, résumé pointing and a brief thinking reaction to assistant questions. The project modal includes a guide message because native dialogs render above the floating mascot. On small screens the existing rule hides the mascot while the assistant is open to avoid overlap. No automatic opening of the greeting.

All other content and layout are retained from V4.1. No Lab, 3D portrait, new dependency or assistant answer logic change.

## Existing features retained from V4.1

V4.1 changes only: remove the standalone Lab and its links; move Mini AK vertically with scrolling; open the greeting on mouse hover (tap remains available on touch devices).

- Regular compressed WebP profile photo from the first photo supplied; the WebGL and software relief portrait, gallery controls and old renderer have been removed.
- Stronger cinematic opening sequence, staggered 0.9–1.05 second scroll-entry transitions, hero parallax, optional browser-supported scroll-linked project graphics. Animations start when content enters the viewport; they are not required for content visibility. Motion can be disabled below the hero or via the command menu; reduced-motion preference is respected by default. To replay opening and entry effects, reload the page.
- Mini AK: an original articulated vector miniature inspired by the supplied blazer/white shirt/dark hair photos, not a photorealistic or genuine 3D reconstruction. It walks vertically down the left edge as you scroll down (and back up when scrolling up). Hover over the character to open its greeting and wave; use tap on touchscreens or keyboard focus. It shows short context-specific messages, opens the assistant, and can be hidden/restored. Its small SVG and CSS require no extra libraries. The existing smaller character on phones is retained. No speech/audio.
- Assistant: local indexed knowledge retrieval, project aliases, intent-specific responses, follow-up context, comparisons, résumé selection, certification and recruiter summaries, source links, and fallback for unknown/private questions. It is not an online generative LLM. All logic is in `src/assistant.js`.
- Recruiter quick overview with links to featured work and both résumé PDFs.
- Universal search dialog: Ctrl+K / Cmd+K or toolbar button. Search projects and sections, open the assistant, or toggle motion.
- Responsive CSS, no new npm dependencies. Old V3 dependency list remains for compatibility; runtime does not import 3D libraries.

## Change content

`src/data.js`: projects, experience and skills. `src/certifications.js`: credentials. `src/assistant.js`: assistant aliases, facts, intents, and ranking. `src/Studio.jsx`: miniature, recruiter view and command search. `src/Enhancements.jsx`: motion and résumé section. `src/style.css`: design. `public/`: photo, PDFs, favicon.

Both résumé PDFs are unchanged. They contain personal contact information; review them and their hyperlinks before publishing. The incoming Tata Technologies role is not represented as existing employment. Illustrative project diagrams are not actual measured experimental results.

## Checks and limitations

V5 JS/JSX syntax checks passed. Run `node --test tests/assistant.test.mjs` to repeat the 14 passing assistant tests. Offline npm dependency installation was attempted but failed due to missing cached dependencies, so a full Vite build has not been verified. Desktop/phone browser behavior should be tested on your own devices before publishing. This is a standalone update; GitHub has not been modified.
