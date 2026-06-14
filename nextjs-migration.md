---
project_type: WEB
---

# Next.js Migration Plan

## 1. Overview
Migrate an existing Vite React application to Next.js using the modern App Router (`app/` directory). The migration will include adopting Server Components, SSR where applicable, and Next.js specific features while maintaining the existing UI and functionality.

## 2. Success Criteria
- The application runs successfully using `next dev` and builds with `next build`.
- All routes (`/`, `/work`, `/project/[id]`, `/about`, `/contact`, `/admin`) are fully functional under the App Router.
- Existing React Router (`react-router-dom`) usage is completely removed and replaced with Next.js specific routing.
- The Tailwind configuration and global styles continue to function correctly.
- Client components are properly marked with `'use client'`.

## 3. Tech Stack
- Next.js (App Router)
- React 18
- Tailwind CSS
- TypeScript

## 4. File Structure
```
app/
  layout.tsx (replaces main.tsx and AppLayout)
  page.tsx (HomePage)
  globals.css (migrated from index.css)
  work/
    page.tsx
  project/
    [id]/
      page.tsx
  about/
    page.tsx
  contact/
    page.tsx
  admin/
    page.tsx
components/ (remains)
lib/ (remains)
hooks/ (remains)
```

## 5. Task Breakdown

### Task 1: Initialize Next.js Environment
- **Agent:** `devops-engineer`
- **Description:** Install Next.js dependencies, update package scripts, create configuration files. Remove Vite-specific files.
- **Dependencies:** None
- **INPUT \u2192 OUTPUT \u2192 VERIFY:** `package.json` \u2192 Updated dependencies and scripts \u2192 Run `npm install` successfully.

### Task 2: Layout & Global Setup
- **Agent:** `frontend-specialist`
- **Description:** Create `app/layout.tsx`, migrate `AppLayout` and global providers (QueryClient, ThemeProvider, Toaster). Migrate `index.css` to `app/globals.css`.
- **Dependencies:** Task 1
- **INPUT \u2192 OUTPUT \u2192 VERIFY:** `src/App.tsx`, `src/index.css` \u2192 `app/layout.tsx`, `app/globals.css` \u2192 Check if styles apply.

### Task 3: Route Migration (Static Pages)
- **Agent:** `frontend-specialist`
- **Description:** Migrate `/`, `/work`, `/about`, `/contact`, `/admin` to App Router.
- **Dependencies:** Task 2
- **INPUT \u2192 OUTPUT \u2192 VERIFY:** `src/pages/*` \u2192 `app/[route]/page.tsx` \u2192 Navigate to routes in browser.

### Task 4: Route Migration (Dynamic Routes)
- **Agent:** `frontend-specialist`
- **Description:** Migrate dynamic route `/project/:id` to `app/project/[id]/page.tsx`. Use Next.js routing hooks if necessary.
- **Dependencies:** Task 3
- **INPUT \u2192 OUTPUT \u2192 VERIFY:** `src/pages/ProjectPage.tsx` \u2192 `app/project/[id]/page.tsx` \u2192 Check dynamic parameters.

### Task 5: Component Refactoring 
- **Agent:** `frontend-specialist`
- **Description:** Add `'use client'` to components needing state/effects. Replace `react-router-dom` `Link` and `useNavigate` with `next/link` and `useRouter`.
- **Dependencies:** Task 3, 4
- **INPUT \u2192 OUTPUT \u2192 VERIFY:** `src/components/*` \u2192 Updated components \u2192 verify no client-side errors.

### Task 6: Next.js Features Implementation (SSR/Optimization)
- **Agent:** `backend-specialist` / `frontend-specialist`
- **Description:** Utilize SSR for data fetching in Server Components (where applicable instead of client-side Tanstack Query), add SEO (metadata in layout/page). Use `next/image` for image optimizations.
- **Dependencies:** Task 5
- **INPUT \u2192 OUTPUT \u2192 VERIFY:** Existing pages \u2192 Pages with Server Actions or `fetch` / `generateMetadata` \u2192 check SEO tags and SSR source code.

## 6. Phase X: Verification
- [ ] Lint: Pass (`next lint`)
- [ ] Build: Success (`next build`)
- [ ] E2E / Manual check: Application works smoothly locally.
