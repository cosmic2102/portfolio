# Neelay Jain — Portfolio

Updated December 2026 to match the supplied final CV. This remains a Next.js App Router project; it retains the original black/orange visual identity, existing project archive, photographs, analytics configuration and L&T report.

## Local development

Use Node.js 20 or later (Node 22 recommended).

```bash
npm ci
npm run dev
```

Open http://localhost:3000. To test a production build:

```bash
npm run build
npm run start
```

## Deploy to Netlify

Push the contents of this folder to the existing portfolio repository, keeping `app`, `components`, `data`, `public`, and package files at repository root. Use the existing Netlify site and Next.js framework detection. Build command: `npm run build`. Do not configure a static `out` folder; this is a Next.js application. Verify the deployment preview before publishing.

## What changed

- Home: computational engineering positioning, research metrics, selected case studies, awards and publications.
- About: updated education, industrial and research experience, skills, leadership and IP.
- Projects: seven research/industry case studies, category filters, direct anchors and retained earlier projects. The bearing entry now uses the documented 99.25% validation accuracy.
- CV: `public/Neelay-Jain-CV.pdf` is the supplied final resume, unchanged.
- Contact: honest email-draft workflow, no nonexistent API call, no false delivery confirmation.
- New content lives in `data/portfolio.js`; earlier project content lives in `data/legacyProjects.js`.

## Review before deployment

- The latest CV links to GitHub `Neelayjain21`; the older source used `Neelayjain02`. Main profile links now follow the CV; individual older project repository/demo URLs are preserved as supplied and should be checked before publishing.
- Verify permission to publicly share the existing L&T report, images, project details and funded research information. The unpublished INSPECT draft and design certificates were not added as public downloads.
- Schematic visuals are explicitly labelled; the ROV feasibility chart is based on supplied manuscript values. No completed reconstruction, GPU benchmark, experimental ROV validation, patent grant or INSPECT DOI is claimed.
- Existing analytics ID is unchanged. Review consent/privacy needs for your intended audience.
- Static syntax/local import and asset checks passed. Full `npm ci` / Next.js build could not be completed in the editing environment because the npm registry DNS lookup failed (EAI_AGAIN). Run the build locally or on Netlify before deploying.
