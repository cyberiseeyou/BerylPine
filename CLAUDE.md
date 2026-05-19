# CLAUDE.md

This file provides guidance to Claude Code when working with code in this repository.

## Project Overview
The **Beryl-AX Pineapple UI** re-engineers the GL.iNet GL-MT3000 (Beryl AX) into an open, modular wireless auditing platform modeled after the WiFi Pineapple. It runs on OpenWrt and provides pentesting capabilities such as network reconnaissance, rogue AP deployment, and traffic analysis.

Reference implementation: https://github.com/canstralian/beryl-ax-pineapple

## Architecture Overview
- **Hardware**: Dual-band Wi-Fi 6 (AX3000) on MediaTek MT7981B SoC, 512 MB RAM, USB‑C power.
- **Base OS**: OpenWrt v24+ Linux 6.6+ kernel.
- **Service Layer**: Python scripts and Node.js utilities for packet capture, rogue AP control, and DNS spoofing.
- **UI Layer**: Next.js React application (`src/app`) exposing API endpoints and dashboards.
- **Persistence**: Audit logs stored on external USB drive (`/mnt/usb`).

## Directory Structure
```
/src
  /app               # React components and routing
  /api               # API route handlers
  /attacks           # Rogue AP modules
  /mitm              # Man‑in‑the‑Middle services
  /recon             # Network scanning tools
  /rogue             # Rogue AP management
  /settings          # Configuration management
  /setup             # Setup scripts
  /utils             # Shared utilities
  /components        # UI components
  /hooks             # Desktop‑specific hooks
  /types             # TypeScript definitions
/app/page.tsx        # Root page with navigation
/locales             # i18n translations

/src/utils           # CLI execution helpers
  run.ts             # Execute internal commands
  helpers.ts
  input.ts
  output.ts
  constants.ts
  message.ts
  state.ts
  storage.ts
  util_functions.ts
  prompt.ts
  autocomplete.ts
  autofocus.ts

/package.json        # npm scripts (dev, build, start, lint)
```

## Development Workflow
- **Start dev server**: `npm run dev`
- **Build production**: `npm run build`
- **Run lint**: `npm run lint`
- **Run tests**:
  - Unit/Integration: `npm run test:unit`
  - End-to-End: `npm run test:e2e`
  - Single test file: `npm run test -- filename.test.tsx`
- **Execute CLI commands**: `node utils/run.ts <command> [args...]`
  - Example: `node utils/run.ts network-scan --wifi`

## Deployment
- **Docker**: Build with `docker build -t beryl-ax-ui .` and run via `docker run -p 8080:8080 beryl-ax-ui`.
- **Production start**: `npm start -- -p 8080`
- **API endpoints**:
  - `GET /api/system/status` – system health
  - `POST /api/rogue/scan` – start SSID scan
  - `PUT /api/rogue/deploy` – deploy custom SSID
  - `POST /api/rogue/filter` – configure MAC whitelist
  - `POST /api/wifi/run` – run Wi‑Fi scan with parameters
  - Additional endpoints in `src/app/api/*/*/route.ts`

## Quick Commands Reference
```bash
# Install dependencies
npm ci

# Start development UI
npm run dev

# Build for production
npm run build

# Run single test
npm run test:file -- my-test.test.tsx

# Execute a CLI command
node utils/run.ts rogue-deploy --ssid "TestAP" --password "secret"

# Docker build & run
docker build -t beryl-ax-ui .
docker run -p 8080:8080 beryl-ax-ui
```

## Extending the Codebase
- Add new CLI commands in `src/utils/run.ts`.
- Create API endpoint handlers under `src/app/api/<category>/`.
- Follow the existing TypeScript interfaces in `src/app/types/`.
- Update `README.md` with usage instructions.

</prepend>
