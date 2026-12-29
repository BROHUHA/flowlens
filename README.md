# FlowLens — Behavioral Web Analytics & Session Anomaly Detection

FlowLens is a behavioral web analytics and session anomaly detection platform built on top of the open-source [Umami](https://umami.is) (`v3.5.0`, MIT License) web analytics engine. It preserves Umami's privacy-first, cookie-less event collection and Next.js/PostgreSQL architecture while adding interactive individual session journey graphs, an aggregated website master navigation graph, CPU-only Isolation Forest session anomaly detection, and a warm editorial modular workspace UI.

---

## Upstream Attribution vs. FlowLens Contributions

| Component | Origin | Description |
| --- | --- | --- |
| Event SDK (`public/script.js`), `/api/send`, `Session` / `WebsiteEvent` storage, Auth & RBAC, Website Management, Settings, Overview Analytics, `@umami/react-zen` UI | **Reused Upstream (Umami `v3.5.0`, MIT)** | Core privacy-first web analytics platform |
| **Individual User Journey Mapping** (`src/lib/journey-engine.ts`, `useJourneyPlayback.ts`, `UserJourneyPage.tsx`, `JourneyGraphView.tsx`, `JourneyNode.tsx`, `SessionAnomalyBanner.tsx`) | **Original FlowLens** | Chronological event-to-graph reconstruction, loop detection, step-by-step playback, visible grid canvas, and anomaly banner integration |
| **Aggregated Master Navigation Graph** (`src/lib/master-graph-engine.ts`, `master-graph-insights.ts`, `getNavigationGraph.ts`, `MasterGraphPage.tsx`) | **Original FlowLens** | Trace-isolated Directly-Follows Graph (DFG) discovery, transition weights, loop metrics, deterministic insights, and unusual-session filtering |
| **CPU-Only ML Anomaly Detection** (`ml/`, `src/lib/ml-bridge.ts`, `sessionAnomalies.ts`, `SessionAnomaly` table, `AnomaliesPage.tsx`) | **Original FlowLens** | 15-feature behavioral extraction, `scikit-learn` `IsolationForest`, atomic per-website model storage, statistical baseline comparison, and synthetic held-out benchmark |
| **Editorial Workspace UI & Local Hub** (`src/app/global.css`, `TopNav.tsx`, `SideNav.tsx`, `DashboardHero.tsx`, `TeamsButton.tsx`, `NavMenu.tsx`) | **FlowLens UI Update** | Warm parchment & espresso theme, rounded-square icon rail, 3-column centered header with **Guide** modal and **Demo Site** link, split hero & modular bento hub, Smart Jump search, and auto-authenticated local mode |
| **E-Commerce Demo Store & Session Seeding** (`public/demo-store/index.html`, `scripts/generate-demo-sessions.mjs`, `scripts/demo-seed.ps1`) | **Original FlowLens** | Self-contained demonstration store connected to `/script.js` and automated Chromium session generator |

---

## Screenshots

### Home Hub
![FlowLens Home Hub](docs/screenshots/flowlens-home-hub.png)

### User Journey Graph
![FlowLens User Journey Graph](docs/screenshots/flowlens-user-journey.png)

### Master Navigation Graph
![FlowLens Master Navigation Graph](docs/screenshots/flowlens-master-graph.png)

### ML Anomaly Detection
![FlowLens ML Anomaly Detection](docs/screenshots/flowlens-anomalies.png)

---

## Quick Start (Windows / PowerShell)

1. **Start PostgreSQL 16** (native or Docker):
   ```powershell
   docker run -d --name flowlens-postgres -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=flowlens -p 127.0.0.1:5432:5432 postgres:16-alpine
   ```
2. **Configure environment:** Copy `.env.example` to `.env` and verify `DATABASE_URL` and `APP_SECRET`.
3. **Install Node & Python ML dependencies:**
   ```powershell
   pnpm install
   python -m venv .venv
   .venv\Scripts\python.exe -m pip install -r ml\requirements.txt
   ```
4. **Sync database schema & build tracker:**
   ```powershell
   pnpm exec prisma db push
   pnpm run build:db
   pnpm run build:tracker
   ```
5. **Run the server:**
   ```powershell
   pnpm dev
   ```
   Open **http://localhost:3000** — local mode automatically lands on the **FlowLens Home Hub** (`/dashboard`) authenticated as `admin`.

> **Tip:** For instant navigation with no per-route dev compilation delay, run `pnpm run build` followed by `pnpm start`.

---

## Documentation

- [`INSTALLATION.md`](INSTALLATION.md) — Prerequisites and detailed Windows 11 setup
- [`DEMO_GUIDE.md`](DEMO_GUIDE.md) — Seeding demo sessions against `/demo-store/index.html`
- [`USER_GUIDE.md`](USER_GUIDE.md) — Navigating dashboards, journeys, graphs, and anomaly views
- [`ARCHITECTURE.md`](ARCHITECTURE.md), [`EVALUATION.md`](EVALUATION.md), and [`LIMITATIONS.md`](LIMITATIONS.md) — Technical architecture and evaluation reports

---

## License & Attribution

FlowLens preserves the **MIT License** ([`LICENSE`](LICENSE)) of Umami Software, Inc. All upstream Umami copyrights and attribution notices remain intact.
