# Education Theme Module

This is a production-ready recreation of the Education module (theme workflow) for the entrepreneurship platform.

Features
- Dashboard with theme cards
- Theme workspace with Overview, Activities, P&L Statement, Reflection, Parent Review
- Auto progress tracking and completion engine
- XP system and persistence using `zustand` + localStorage
- Responsive UI

Quick start

1. Install dependencies

```bash
cd "c:\Users\conta\OneDrive\Documents\education"
npm install
```

2. Run dev server

```bash
npm run dev
```

3. Build for production

```bash
npm run build
```

Notes
- State persists to `localStorage` under the key `education-app-state`.
- The P&L calculator updates totals live.
- Completion logic is enforced automatically as users fill sections.

Next steps
- Integrate build artifacts into the main website or embed as a microfrontend.
- Optionally adopt the site's design tokens for pixel-perfect matching.
