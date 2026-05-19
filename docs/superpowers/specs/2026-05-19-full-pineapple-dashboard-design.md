---
name: full-pineapple-dashboard-design
description: Design spec for a full‑featured Pineapple‑style dashboard UI and feature set.
metadata:
  type: reference
---

# Full‑Featured Pineapple‑Style Dashboard – Design Spec

**Date:** 2026‑05‑19

## Overview
Create a UI that mirrors the classic Wi‑Fi Pineapple experience while leveraging modern React/Next.js best practices. The spec covers navigation, dashboard widgets, client management, attack wizards, rogue‑AP manager, logging, settings, theming, and responsive behavior.

---

## 1. Architecture & Project Structure

| Layer | Path | Purpose |
|-------|------|---------|
| **App Shell** | `src/app/layout.tsx` | Persistent sidebar, top bar (theme toggle, brand), `<main>` outlet for pages. |
| **Pages** | `src/app/*` | Individual feature routes:
- `/dashboard` – widget dashboard
- `/clients` – client table & actions
- `/attacks/deauth`, `/attacks/dns-spoof`, `/attacks/mitm` – wizard UI for each attack
- `/rogue` – SSID gallery & manager
- `/logs` – real‑time log view
- `/settings` – system & app configuration |
| **UI Components** | `src/components/*` | Reusable components (Sidebar, Header, Widget, Table, Modal, Button, ThemeToggle). |
| **State Management** | `src/context/*` | React Context + `useReducer` for global UI state (theme, selected client, active attacks). |
| **API Wrapper** | `src/lib/api.ts` | Thin wrapper around `fetch` for all `/api/*` endpoints, handling JSON, errors, loading flags. |
| **Styling** | Tailwind CSS (already in `package.json`) | Enables dark mode, responsive grid, utility‑first styling. |
| **Feature Modules** | Separate folders under `src/components/` (e.g., `dashboard`, `clients`, `attacks`, `rogue`). Keeps concerns isolated for future extension. |

---

## 2. Navigation (Sidebar)

- Collapsible vertical sidebar on the left.
- Items with icons + label: Dashboard, Clients, Attacks, Rogue AP, Logs, Settings.
- Active route highlighted.
- Hover tooltips when collapsed.
- Responsive: turns into a top‑drawer on screens < 768 px.
- Theme toggle button placed in the top bar (light/dark).

---

## 3. Dashboard Widgets

| Widget | Data Source | Interaction |
|--------|-------------|-------------|
| **System Health** | `GET /api/system/status` | Shows uptime, CPU, RAM, storage. Click to open detailed system page. |
| **Client Summary** | Derived from client list endpoint | Shows total clients, online/offline counts. Clicking filters the client table. |
| **Active Attacks** | In‑memory state of running attacks | List of ongoing attacks with stop button. |
| **Log Tail** | WebSocket or polling of `/api/run/logs` | Real‑time scrolling log; filter dropdown (system, attack, network). |

- Widgets are draggable via `react-beautiful-dnd` so users can rearrange them.
- Each widget respects dark mode automatically.

---

## 4. Clients Page

- Table view with sortable columns: Hostname, IP, MAC, OS (detected), Signal, Last Seen.
- Inline search bar (client‑side filtering).
- Filter chips for whitelist/blacklist status.
- Row actions (icons):
  - **Detect OS** – triggers `/api/recon/os-detect` for that IP.
  - **Block** – adds MAC to blacklist via `/api/rogue/filter`.
  - **Deauth** – opens attack wizard pre‑filled with the client IP.
- Bulk‑action checkboxes with “Export CSV” button.
- Persist column order and width in `localStorage`.

---

## 5. Attack Wizards

Each attack lives under `/attacks/<name>` and follows a wizard‑style UI:
1. **Select Targets** – multi‑select list or map of clients.
2. **Configure Parameters** – e.g., deauth count, interval, DNS‑spoof domain.
3. **Review** – summary screen with estimated impact.
4. **Run / Schedule** – immediate execution or schedule with a simple cron‑like picker.
5. **Live Status** – progress bar, cancel button, log snippet.

- Forms use `react-hook-form` for validation.
- All wizard steps are reusable components (`WizardStep`, `WizardNav`).

---

## 6. Rogue AP Manager

- Grid of SSID cards showing:
  - SSID name, status (active/inactive), signal strength, connected client count.
  - Action icons: Edit, Toggle, Delete.
- **Add New SSID** button opens a modal with template options:
  - Open network, WPA2‑PSK, Captive portal (auto‑creates iptables redirect).
- Bulk import/export of SSID configurations (JSON).
- Supports “SSID Pool” view where multiple SSIDs rotate automatically (as in the original Pineapple).

---

## 7. Logs Page

- Real‑time scrolling view using SSE (`EventSource`) from `/api/run/logs`.
- Dropdown filter (System, Attack, Network, Rogue‑AP).
- Search bar for keyword filtering.
- Export to JSON/CSV button.
- Clickable line numbers that scroll the dashboard to the related widget.

---

## 8. Settings

- Tabbed layout: **Network**, **Storage**, **Tools**, **Security**, **Advanced**.
- Each tab contains grouped form fields with validation.
- “Factory Reset” button triggers a confirmation modal with double‑click guard.
- Settings are persisted via the backend (`/api/settings`) and cached client‑side.

---

## 9. Theming & Responsiveness

- **Dark mode** toggled via top‑bar button; persisted in `localStorage` and applied via Tailwind’s `dark:` variant.
- Mobile‑first breakpoints: sidebar collapses, widgets stack vertically, tables become card lists on < 640 px.
- All fonts & icons use Material Icons for consistency with classic Pineapple UI.

---

## 10. Security Considerations

- All fetch calls include CSRF token from a hidden meta tag.
- UI never exposes raw shell commands; only approved API endpoints are callable.
- Role‑based UI gating (future‑proof): admin‑only sections (e.g., Factory Reset) are hidden for non‑admin users.
- Input validation on all form fields (client‑side + server‑side).

---

## 11. Testing Strategy (TDD)

- **Unit tests** for each component using Jest + React Testing Library.
- **Integration tests** for API wrappers using MSW (Mock Service Worker).
- **E2E tests** with Playwright covering critical flows: login → dashboard → start deauth → stop attack.
- Tests run in CI via `npm run test` and must achieve ≥ 90 % coverage before merge.

---

## 12. Implementation Roadmap (high level)

1. Scaffold sidebar + layout (src/app/layout.tsx) and ensure the app router is configured accordingly. 
2. Implement theme toggle and dark‑mode styles.
3. Build Dashboard page with widget containers and drag‑and‑drop.
4. Create Clients table component with actions.
5. Develop Attack wizard framework and deauth example.
6. Add Rogue AP gallery and SSID modal.
7. Integrate real‑time logs via SSE.
8. Finish Settings pages and factory‑reset flow.
9. Write unit, integration, and E2E tests.
10. Polish responsiveness and mobile drawer.

---

**Next steps** – I will write the implementation plan (tasks, file changes, test strategy) and store it in the repo. Let me know if any part of this spec needs adjustment before we move on.
