# Neelay Jain — Engineering portfolio, editorial motion edition

Updated Next.js App Router site; existing pages, project archive, photos, CV and internship report retained. No extra runtime dependencies were introduced for the motion redesign.

## Run locally

```bash
npm ci
npm run dev
```

Open http://localhost:3000. For deployment run `npm run build`, then `npm run start` to test the production site. The existing Netlify Next.js deployment can continue using its normal build settings; replace your existing repository files and push after checking locally.

## Design system

- Graphite / mint dark mode, paper / cobalt light mode. Starts with the device preference; manual choice persists in `localStorage` (`nj-theme`).
- Editorial typography, full-width alternating project chapters, original technical SVG plates, concise research status labels.
- `lib/field.js`: original native WebGL scalar-field visualization (4,225 vertices), pointer/scroll response, resolution cap, visibility-aware render loop, and SVG fallback. The field is procedural artwork, **not research simulation data**.
- `components/MotionLayer.jsx`: intersection-based reveals, scroll progress, bounded parallax; `app/template.js`: route-entry transitions. Reduced-motion settings disable continuous/entrance motion and parallax.
- Data in `data/portfolio.js` and `data/legacyProjects.js`; color/motion tokens in `app/globals.css`.
- Research graphics are explicitly labelled schematic/illustrative except the heave feasibility chart, derived from the supplied INSPECT manuscript's simulation results. Manuscript and IP certificates are not included in the public site. Existing legacy image/repository links retained; confirm permission and repository ownership before publishing.

## Design references

Original implementation, not a copy of another site:
- Bruno Simon — https://bruno-simon.com/ — spatial WebGL as part of the portfolio experience.
- Dennis Snellenberg — https://dennissnellenberg.com/about — deliberate micro-interactions and transitions.
- Stefan Vitasović — https://tympanus.net/codrops/2025/03/05/case-study-stefan-vitasovic-portfolio-2025/ — geometric typography, shader visuals and coordinated scroll motion.
- Daniel Spatzek — https://www.commarts.com/webpicks/daniel-spatzek — typography and distinct transitions.

## Verification / deployment checklist

All JS/JSX sources syntax-transpiled with TypeScript. Browser layout was checked using a standalone rendering of the same JSX markup and CSS (not the actual Next runtime). The browser environment did not expose WebGL; the fallback was checked. The npm registry could not be reached, so `npm ci`, full Next.js build, live route transitions and GPU execution require local verification. Check both themes, keyboard navigation, small-screen menu, reduced motion, project filters/hash links, contact email draft, report/CV links, and WebGL on your device. No live deployment was performed.

The contact form opens a mailto draft and does not submit messages to a backend. Existing Google Analytics configuration was retained. Verify the current GitHub profile (`Neelayjain21`) versus legacy repository URLs (`Neelayjain02`) before deployment.
