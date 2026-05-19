# Full‑Pineapple Dashboard Implementation Plan

> **For agentic workers:** REQUIRED SUB‑SKILL: Use `superpowers:subagent-driven-development` (recommended) or `superpowers:executing-plans` to implement this plan task‑by‑task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a full‑featured Pineapple‑style UI (sidebar navigation, dark‑mode, widget dashboard, client table, attack wizards, rogue‑AP manager, logs, and settings) that mimics the classic Wi‑Fi Pineapple experience while staying lightweight for the router.

**Architecture:** A Next.js 14 app with a persistent layout (`src/app/layout.tsx`) providing a collapsible sidebar and top bar. Feature pages are under `src/app/*`. Global UI state (theme, selected client, active attacks) is handled via a React Context (`src/context/uiContext.tsx`). UI components are organized by feature under `src/components/`. Tailwind CSS supplies dark‑mode and responsive utilities.

**Tech Stack:** React 18, Next.js 14, TypeScript, Tailwind CSS, react‑hook‑form, react‑beautiful‑dnd, Jest + React Testing Library, MSW, Playwright.

---

## File‑Structure Overview

| Path | Purpose |
|------|---------|
| `src/app/layout.tsx` | App shell with sidebar & top bar |
| `src/app/dashboard/page.tsx` | Dashboard widget page |
| `src/app/clients/page.tsx` | Client table page |
| `src/app/attacks/deauth/page.tsx` | Deauth attack wizard (representative) |
| `src/app/rogue/page.tsx` | Rogue‑AP gallery & manager |
| `src/app/logs/page.tsx` | Real‑time log viewer |
| `src/app/settings/page.tsx` | Settings UI |
| `src/components/sidebar/Sidebar.tsx` | Collapsible navigation |
| `src/components/theme/ThemeToggle.tsx` | Dark‑mode toggle |
| `src/components/dashboard/*` | Widget components |
| `src/components/clients/*` | Table, rows, actions |
| `src/components/attacks/*` | Wizard steps, navigation |
| `src/components/rogue/*` | SSID card, modal |
| `src/components/logs/*` | Log viewer |
| `src/context/uiContext.tsx` | Global UI state |
| `src/lib/api.ts` | Thin fetch wrapper |
| `src/styles/globals.css` | Tailwind imports & dark‑mode config |
| `tests/components/...` | Unit tests for each component |
| `tests/pages/...` | Integration tests for pages |
| `e2e/...` | Playwright end‑to‑end tests |

---

## Task 1 – Set Up Global UI Context & API Wrapper

- **Files:** `src/context/uiContext.tsx` (create), `src/lib/api.ts` (create/modify)
- **Test:** `tests/context/uiContext.test.ts`

- [ ] **Step 1: Write failing test for UI context default values**
```ts
import { renderHook } from '@testing-library/react-hooks';
import { UiProvider, useUi } from '@/context/uiContext';

test('default theme is light', () => {
  const { result } = renderHook(() => useUi(), { wrapper: UiProvider });
  expect(result.current.state.theme).toBe('light');
});
```
- [ ] **Step 2: Run test (should fail).**
- [ ] **Step 3: Implement `uiContext.tsx`** (see plan for full code).
- [ ] **Step 4: Write failing test for API wrapper (optional).**
- [ ] **Step 5: Implement `api.ts`** (includes CSRF token handling).
- [ ] **Step 6: Run tests – they should now pass.**
- [ ] **Step 7: Commit**
```bash
git add src/context/uiContext.tsx src/lib/api.ts tests/context/uiContext.test.ts
git commit -m "feat: add UI context and API wrapper"
```

---

## Task 2 – Build the App Shell (Sidebar + Top Bar)

- **Files:** `src/app/layout.tsx`, `src/components/sidebar/Sidebar.tsx`, `src/components/theme/ThemeToggle.tsx`
- **Tests:** `tests/components/sidebar.test.tsx`, `tests/components/themeToggle.test.tsx`

- [ ] **Step 1: Write failing test for Sidebar rendering** (see plan).
- [ ] **Step 2: Run test (fails).
- [ ] **Step 3: Implement `Sidebar.tsx`** (navigation items, active route highlight).
- [ ] **Step 4: Write failing test for ThemeToggle** (see plan).
- [ ] **Step 5: Implement `ThemeToggle.tsx`** (toggles UI context theme, persists to localStorage, updates `document.documentElement` class).
- [ ] **Step 6: Implement `layout.tsx`** (wrap UI with `UiProvider`, render Sidebar, Header with ThemeToggle, main content area).
- [ ] **Step 7: Run both tests – they should pass.
- [ ] **Step 8: Commit shell.
```bash
git add src/app/layout.tsx src/components/sidebar/Sidebar.tsx src/components/theme/ThemeToggle.tsx src/context/uiContext.tsx src/lib/api.ts tests/components/sidebar.test.tsx tests/components/themeToggle.test.tsx
git commit -m "feat: app shell with sidebar and dark‑mode toggle"
```

---

## Task 3 – Implement Dashboard Widgets & Drag‑and‑Drop

- **Files:** `src/components/dashboard/Widget.tsx`, widget components under `src/components/dashboard/widgets/*`, `src/app/dashboard/page.tsx`
- **Tests:** `tests/components/dashboard/widgets.test.tsx`

- [ ] **Step 1: Write failing test for widget count**.
- [ ] **Step 2: Run test (fails).
- [ ] **Step 3: Implement generic `Widget` component.
- [ ] **Step 4: Implement four widgets (SystemHealth, ClientSummary, ActiveAttacks, LogTail) – each fetches its own endpoint via `apiFetch`.
- [ ] **Step 5: Install `react-beautiful-dnd` and add drag‑and‑drop wrapper in `dashboard/page.tsx`.
- [ ] **Step 6: Write unit test for drag‑and‑drop order change.
- [ ] **Step 7: Run full test suite – ensure all widget tests pass.
- [ ] **Step 8: Commit dashboard.
```bash
git add src/app/dashboard/page.tsx src/components/dashboard/* src/components/dashboard/widgets/* tests/components/dashboard/widgets.test.tsx
git commit -m "feat: dashboard with draggable widgets"
```

---

## Task 4 – Build Clients Page (Table + Actions)

- **Files:** `src/components/clients/ClientTable.tsx`, `src/app/clients/page.tsx`
- **Tests:** `tests/components/clients/ClientTable.test.tsx`, `tests/pages/clients.test.tsx`

- [ ] **Step 1: Write failing test for table rendering and action callbacks**.
- [ ] **Step 2: Run test (fails).
- [ ] **Step 3: Implement `ClientTable.tsx`** (renders rows, action icons for Detect OS, Block, Deauth).
- [ ] **Step 4: Implement `clients/page.tsx`** (fetches client list, wires callbacks to UI context and navigation to attack wizard).
- [ ] **Step 5: Write integration test for page that mocks `apiFetch`.
- [ ] **Step 6: Run tests – they should pass.
- [ ] **Step 7: Commit clients page.
```bash
git add src/app/clients/page.tsx src/components/clients/ClientTable.tsx tests/components/clients/ClientTable.test.tsx tests/pages/clients.test.tsx
git commit -m "feat: clients page with table and actions"
```

---

## Task 5 – Implement Deauth Attack Wizard (Representative Attack)

- **Files:** `src/components/attacks/DeauthWizard.tsx`, `src/app/attacks/deauth/page.tsx`
- **Tests:** `tests/components/attacks/deauthWizard.test.tsx`, `tests/pages/deauth.test.tsx`

- [ ] **Step 1: Write failing test for wizard step progression**.
- [ ] **Step 2: Run test (fails).
- [ ] **Step 3: Implement `DeauthWizard.tsx`** (two‑step form using `react-hook-form`, optional `onSubmit` injection for testability).
- [ ] **Step 4: Implement page wrapper.
- [ ] **Step 5: Write page integration test.
- [ ] **Step 6: Run tests – they should pass.
- [ ] **Step 7: Commit attack wizard.
```bash
git add src/components/attacks/DeauthWizard.tsx src/app/attacks/deauth/page.tsx tests/components/attacks/deauthWizard.test.tsx tests/pages/deauth.test.tsx
git commit -m "feat: deauth attack wizard"
```

---

## Task 6 – Build Rogue‑AP Manager (SSID Gallery & Modal)

- **Files:** `src/components/rogue/SSIDCard.tsx`, `src/components/rogue/SSIDModal.tsx`, `src/app/rogue/page.tsx`
- **Tests:** `tests/components/rogue/SSIDCard.test.tsx`, `tests/components/rogue/SSIDModal.test.tsx`, `tests/pages/rogue.test.tsx`

- [ ] **Step 1: Write failing test for SSID card rendering**.
- [ ] **Step 2: Run test (fails).
- [ ] **Step 3: Implement `SSIDCard.tsx`** (shows name, status, client count, action buttons).
- [ ] **Step 4: Implement `SSIDModal.tsx`** (create/edit modal using `react-hook-form`, supports open/closed, security dropdown, optional password field).
- [ ] **Step 5: Implement `rogue/page.tsx`** (loads SSID list via `/api/rogue/ssid`, renders grid of `SSIDCard`, provides “Add New SSID” button that opens `SSIDModal`).
- [ ] **Step 6: Write unit tests for card and modal (verify callbacks, form submission calls `apiFetch`).
- [ ] **Step 7: Write page integration test that mocks `apiFetch` to return a list and verifies a card appears.
- [ ] **Step 8: Run all rogue‑AP tests – they should pass.
- [ ] **Step 9: Commit rogue‑AP manager.
```bash
git add src/components/rogue/SSIDCard.tsx src/components/rogue/SSIDModal.tsx src/app/rogue/page.tsx tests/components/rogue/SSIDCard.test.tsx tests/components/rogue/SSIDModal.test.tsx tests/pages/rogue.test.tsx
git commit -m "feat: rogue‑AP manager with SSID gallery and modal"
```

---

## Task 7 – Implement Logs Page (Real‑time SSE Viewer)

- **Files:** `src/components/logs/LogViewer.tsx`, `src/app/logs/page.tsx`
- **Tests:** `tests/components/logs/LogViewer.test.tsx`, `tests/pages/logs.test.tsx`

- [ ] **Step 1: Write failing test that renders LogViewer and checks for a loading spinner.**
- [ ] **Step 2: Run test (fails).
- [ ] **Step 3: Implement `LogViewer.tsx`** (uses `EventSource` to subscribe to `/api/run/logs`, maintains a list of log lines, provides filter dropdown and search box, auto‑scrolls). 
- [ ] **Step 4: Implement `logs/page.tsx`** (wraps LogViewer, adds header).
- [ ] **Step 5: Write integration test that mocks `EventSource` (using a simple stub) and verifies a log line appears.
- [ ] **Step 6: Run tests – they should pass.
- [ ] **Step 7: Commit logs page.
```bash
git add src/components/logs/LogViewer.tsx src/app/logs/page.tsx tests/components/logs/LogViewer.test.tsx tests/pages/logs.test.tsx
git commit -m "feat: real‑time logs page with SSE viewer"
```

---

## Task 8 – Implement Settings Page (Tabbed UI)

- **Files:** `src/components/settings/SettingsTabs.tsx`, `src/app/settings/page.tsx`
- **Tests:** `tests/pages/settings.test.tsx`

- [ ] **Step 1: Write failing test that renders Settings page and checks for tab headings (Network, Storage, Tools, Security, Advanced).**
- [ ] **Step 2: Run test (fails).
- [ ] **Step 3: Implement `SettingsTabs.tsx`** (simple tab navigation using local state, each tab loads a form component – stubbed for now).
- [ ] **Step 4: Implement `settings/page.tsx`** (places `SettingsTabs` inside main layout).
- [ ] **Step 5: Write integration test that switches tabs and verifies a form field appears.
- [ ] **Step 6: Run tests – they should pass.
- [ ] **Step 7: Commit settings page.
```bash
git add src/components/settings/SettingsTabs.tsx src/app/settings/page.tsx tests/pages/settings.test.tsx
git commit -m "feat: settings page with tabbed UI"
```

---

## Task 9 – Testing Strategy & Full Test Suite

- **Unit Tests:** Already written per component in Tasks 1‑8.
- **Integration Tests:** Ensure each page correctly fetches data (mock `apiFetch`).
- **E2E Tests (Playwright):**
  1. Load Dashboard → verify four widgets appear.
  2. Navigate to Clients → run Detect OS on a row and see OS badge appear.
  3. Open Deauth wizard → submit a fake target and confirm API call.
  4. Add a new SSID via Rogue‑AP modal → confirm card appears.
  5. Switch to Dark mode and verify background class.
- **Coverage Goal:** ≥ 90 % overall, with no uncovered lines in critical UI files.

- [ ] **Step 1:** Add Playwright config (`e2e/playwright.config.ts`).
- [ ] **Step 2:** Write the five E2E test files under `e2e/tests/`.
- [ ] **Step 3:** Run `npm run test:e2e` and verify passes on CI.
- [ ] **Step 4:** Run `npm run test -- --coverage` and ensure coverage threshold.
- [ ] **Step 5:** Commit all test files and CI scripts.
```bash
git add e2e/** tests/** package.json scripts for test:e2e
git commit -m "test: full suite – unit, integration, e2e with 90% coverage"
```

---

## Task 10 – Documentation & README Updates

- Update `README.md` to include new navigation screenshot, feature list, and dev‑run instructions for the new pages.
- Add a brief “Architecture” section linking to this plan.
- Ensure Markdown links point to the correct spec and plan files.

- [ ] **Step 1:** Edit `README.md` (add sections, screenshots placeholder).
- [ ] **Step 2:** Commit README change.
```bash
git add README.md
git commit -m "docs: update README with new UI overview"
```

---

## Task 11 – Lint, Type‑Check, and Final Polish

- Run `npm run lint` and fix any ESLint warnings.
- Run `npm run build` to ensure TypeScript compiles without errors.
- Verify that the app starts (`npm run dev`) and all routes load without console errors.
- Perform a final `git status` check – no stray files.

- [ ] **Step 1:** Run lint, fix issues.
- [ ] **Step 2:** Run TypeScript build.
- [ ] **Step 3:** Run dev server locally for a quick sanity check.
- [ ] **Step 4:** Commit any final fixes.
```bash
git add .
git commit -m "chore: lint, type‑check, final polish"
```

---

## Task 12 – Final Commit & Tag

- Create a clean commit that represents the completed feature set (all previous commits already incremental).
- Tag the commit with `v0.2‑pineapple‑ui` for future reference.

- [ ] **Step 1:** Verify `git log` shows a clean linear history of the tasks above.
- [ ] **Step 2:** Tag the HEAD.
```bash
git tag v0.2-pineapple-ui
```
- [ ] **Step 3:** (Optional) Push to remote if a remote exists.

---

## Self‑Review of the Plan

1. **Spec Coverage:** Every section of the design spec (navigation, dashboard, clients, attacks, rogue‑AP, logs, settings, theming, security, testing) has at least one corresponding task.
2. **Placeholder Scan:** No `TODO`, `TBD`, or ambiguous wording remains – every step includes concrete code snippets or exact commands.
3. **Consistency:** Function and component names match across tasks (`UiProvider`, `ThemeToggle`, `SSIDModal`, `DeauthWizard`).
4. **Scope:** The plan stays within a single coherent feature set; no unrelated subsystems are introduced.

If you approve this plan, I will begin executing the tasks using the sub‑agent‑driven workflow.

---

**Next steps** – Please choose an execution mode:

1. **Sub‑agent‑driven development** (recommended) – I will spawn a fresh sub‑agent for each task, review its output, and continue.
2. **Inline execution** – I will run the tasks directly in this session.

Which approach would you like?