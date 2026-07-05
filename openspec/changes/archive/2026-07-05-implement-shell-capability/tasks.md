## 1. Shell Foundation

- [x] 1.1 Create `components/shell` module with `TopBar`, `EmptyState`, `ThemeToggle`, and barrel exports.
- [x] 1.2 Add i18n shell foundations in `lib/i18n/types.ts`, `lib/i18n/uk.ts`, and `lib/i18n/en.ts` for hero and theme labels.
- [x] 1.3 Update `app/layout.tsx` to provide root shell structure and top bar composition.

## 2. Responsive Layout and Empty State

- [x] 2.1 Update `app/page.tsx` to branch on active URL location params and render empty-state hero when location is absent.
- [x] 2.2 Implement responsive 1/2/3-column layout behavior at `<768`, `768-1279`, and `>=1280` breakpoints.
- [x] 2.3 Ensure downstream capability regions are hidden or placeholdered in empty-state mode.

## 3. Theme and Accessibility Baseline

- [x] 3.1 Implement client-side theme toggle persistence using local storage key `theme` and root `data-theme` updates.
- [x] 3.2 Ensure no cookies are introduced for shell or theme behavior.
- [x] 3.3 Add and verify visible focus styles for all interactive shell controls.

## 4. Validation and Traceability

- [x] 4.1 Verify shell behavior matches `docs/specs/01-shell.md` acceptance criteria and FR-SHELL-01/02/03.
- [x] 4.2 Run project validation commands (`npm run lint`, `tsc --noEmit`, `npm run build`) and resolve shell-related issues.
- [x] 4.3 Record implemented file changes and capability status update in `docs/current-state.md` at session end.
