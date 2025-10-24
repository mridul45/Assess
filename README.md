# PDF Highlighter

Single page React application for reviewing PDF reports with guided findings and contextual text highlighting. Built with Vite for fast feedback and a production-ready structure.

## Features
- Render bundled PDF reports via `react-pdf` with a preconfigured worker.
- Toggle contextual highlights that jump directly to the referenced page and mark matching text spans.
- Centralised report metadata and highlight configuration for easy updates.
- Inline loading, error, and status overlays for resilient PDF rendering.
- Lightweight utility-first styling with Tailwind-inspired classes.

## Tech Stack
- React 19 with functional components and hooks.
- Vite 7 for the build toolchain and dev server.
- `react-pdf` and `pdfjs-dist` for PDF rendering.
- ESLint 9 with the recommended React hook rules.
- PropTypes for runtime prop validation.

## Project Structure
```
.
├── src
│   ├── App.jsx                # Layout and highlight orchestration
│   ├── App.css
│   ├── assets
│   │   └── reports
│   │       └── maersk-q2-2025-report.pdf
│   ├── components
│   │   ├── AnalysisPanel.jsx  # Findings list and inline reference triggers
│   │   └── PDFViewer.jsx      # PDF rendering, highlighting, and status UI
│   ├── config
│   │   └── report.js          # Report metadata, highlight targets, defaults
│   ├── index.css
│   └── main.jsx               # React entry point
├── index.html
├── package.json
└── vite.config.js
```

## Configuration
`src/config/report.js` centralises report metadata and highlight behaviour:
- `defaultReport` defines the bundled PDF, display metadata, and default highlight styling.
- `highlightTargets` lists the findings rendered in the analysis panel. Each target maps an identifier to the destination page and the search terms used by the viewer.
- `defaultHighlightState` sets the initial highlight toggle consumed by `App.jsx`.

To add a new finding:
1. Drop the PDF inside `src/assets/reports/`. Vite will bundle the asset automatically.
2. Import the PDF in `report.js` and update `defaultReport.file`.
3. Append a target object to `highlightTargets` with `id`, `label`, `page`, and optional `searchTerms`.
4. Reference the new `id` from user interactions (for example, a button in `AnalysisPanel.jsx`).

`PDFViewer.jsx` listens for highlight updates, clears previous matches, and reapplies highlights using the configured search terms. Loader, error, and overlay components keep the UI informative if the PDF fails to parse.

## Prerequisites
- Node.js 18.18 or newer (20 LTS recommended).
- npm 9 or newer (bundled with recent Node versions).

Check local versions:
```
node --version
npm --version
```

## Setup
1. Install dependencies:
   ```
   npm install
   ```
2. Ensure the report asset (`src/assets/reports/maersk-q2-2025-report.pdf`) is present. Replace it if required and update `src/config/report.js`.

## Development Workflow
- Start the Vite dev server with hot module reload:
  ```
  npm run dev
  ```
  The server prints a local URL (default http://localhost:5173). Open it in a browser and use the analysis panel buttons to toggle highlights.

- Run lint checks before committing:
  ```
  npm run lint
  ```
  Fix any warnings or errors to maintain code quality.

## Production Build
Create an optimized bundle:
```
npm run build
```
The output is stored in `dist/`. To preview the built bundle locally:
```
npm run preview
```
The preview server defaults to http://localhost:4173.

## Deployment Notes
- The build embeds the PDF asset. For large or frequently updated reports, consider host­ing the file on a CDN and update `defaultReport.file` to use the hosted URL.
- React PDF currently loads the PDF.js worker from a CDN (`unpkg.com`). If your deployment target blocks external CDN access, host the worker locally and update the worker path in `PDFViewer.jsx`.
- Monitor bundle size warnings emitted during `npm run build`. Introduce dynamic imports or manual chunks if the viewer grows substantially.

## Troubleshooting
- **Blank viewer**: Check the browser console for worker loading errors. Confirm network access to `pdf.worker.min.mjs` or update the worker path.
- **Missing highlights**: Ensure highlight IDs match between `AnalysisPanel.jsx` and `highlightTargets`, and verify the `searchTerms` text appears on the target page.
- **ESLint failures**: Run `npm run lint -- --fix` to auto-fix supported issues, then address any remaining warnings manually.
