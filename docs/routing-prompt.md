# Routing + Inner Pages Prompt

Add routing and inner pages to this React + TypeScript app using `react-router@8`
(install it; it's not currently in package.json). Keep the existing design tokens,
UI primitives, and styling approach.

## Routes

- `/` Home (existing page)
- `/mobile` Mobile plans (with a `#payg` anchor)
- `/broadband` Broadband & TV (with a `#tv` anchor)
- `/support` Support
- `*` Not Found page with a link home

## Implementation

- Create `src/routes/router.tsx` with `createBrowserRouter`; render it via
  `<RouterProvider>` from `src/App.tsx`.
- Update `SiteLayout` to render `<Outlet />`, add `<ScrollRestoration />`, and
  move focus to `<main id="main">` on route change.
- Move nav/footer link data into `src/data/site.ts` and use `Link`/`NavLink`
  with active styles. Close the mobile menu on navigation and Escape.
- Extract reusable `PageHero`, `SectionHeader`, and `PlanCard` from the home
  sections and reuse them on the new pages.
- Update header, footer, and CTA links to point at the new routes.
- Preserve accessibility: one h1 per page, landmarks, labels, focus states,
  skip link.

## Verify

- `npm run lint` and `npm run build` both pass.
- Smoke-test each route.
