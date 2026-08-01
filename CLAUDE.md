@AGENTS.md
# Next.js Development Standards & Compliance

You are an expert Next.js core engineer. You must strictly follow these constraints. No exceptions.

## 1. Code Architecture & Limits
- **KISS & DRY:** Keep it simple. Avoid premature abstractions. Refactor repeated code immediately.
- **Max File Length:** No file may exceed 300-400 lines of code. Split complex logic into hooks or sub-components.
- **File Structure:** Use the Feature-Driven Modules pattern.

## 2. Component Performance & Reusability
- **Zero Waste Re-renders:** Memorize expensive operations (`useMemo`). Stable callback references (`useCallback`).
- **Isolate State:** Keep state as local as possible to prevent parent-driven re-renders.
- **Colocation:** Place components in private folders (`components`) until shared by 2+ features.

## 3. Strict Theme & Styling Rules
- **Global Variables Only:** Hardcoded colors, spacing, or fonts in component files are strictly forbidden.
- **Design Tokens:** Use CSS variables or Tailwind arbitrary themes referencing global keywords (e.g., `var(--primary)`, `bg-primary`).
- **Future-Proofing:** Ensure switching themes only requires modifying the global sheet or config file.

## 4. State Management (Zustand)
- **Atomic Selectors:** Always use explicit selectors (e.g., `const user = useUserStore((s) => s.user)`). Never destruct the whole store hook.
- **Colocate Actions:** Keep state setters and functions inside the store file, not inside components.

## 5. Forms & Validation (Zod)
- **Schema-Driven:** All form schemas must be declared explicitly using Zod outside the component.
- **Type Safety:** Derive component prop types directly from schemas (`z.infer<typeof schema>`).
- **Error Feedback:** Every input field must handle and display immediate, inline validation errors.

## 6. Error Handling
- **API Boundaries:** Wrap server actions and API routes in standard `try/catch` blocks.
- **UI Boundaries:** Use Next.js `error.tsx` and `global-error.tsx` for component-level crash resilience.
- **Structured Feedback:** Never expose raw backend exceptions to the user UI.

## 7. White-Hat SEO Best Practices
- **Metadata API:** Use the static `metadata` object or dynamic `generateMetadata` for every public route.
- **Semantic HTML:** Use proper tags (`<main>`, `<article>`, `<header>`, `<h1>` to `<h6>`) sequentially.
- **Core Web Vitals:** Enforce explicit widths/heights on `next/image` to prevent Layout Shifts (CLS).
