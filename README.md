# BedTrack — Hospital Bed Availability System

> **UI Prototype** — layout, navigation, components, and interaction flow only.
> Every integration point is marked with a `// TODO:` comment so a backend can be wired in cleanly.

---

## Quick Start

```bash
cd bedtrack
npm install
npm start
# Opens at http://localhost:3000
```

---

## Folder Structure

```
bedtrack/
├── public/
│   └── index.html                          # HTML shell + Google Fonts (Syne + Mulish)
│
├── src/
│   ├── index.js                            # React entry point
│   ├── App.jsx                             # Router + AppProvider + global layout
│   │
│   ├── styles/
│   │   └── global.css                      # All design tokens, resets, component primitives
│   │
│   ├── context/
│   │   └── AppContext.js                   # Shared state: hospital login sim, toast
│   │
│   ├── data/                               # Static mock data — replace with API calls
│   │   ├── hospitals.js                    # Hospital list + filter/derive helpers
│   │   └── activityLog.js                  # Timeline entries for Activity Log page
│   │
│   ├── hooks/                              # Custom React hooks
│   │   ├── useHospitals.js                 # Search + bed-type filter logic
│   │   ├── useBedForm.js                   # Update Beds form state + submit handler
│   │   └── useBedStatus.js                 # Inline-edit table state
│   │
│   ├── components/
│   │   ├── common/                         # Shared across both modules
│   │   │   ├── Navbar.jsx                  # Sticky top nav with User/Hospital toggle
│   │   │   ├── StatusBadge.jsx             # Green / Yellow / Red animated pill badge
│   │   │   ├── StatCard.jsx                # Big-number metric card
│   │   │   ├── OccupancyBar.jsx            # Labelled occupancy progress bar
│   │   │   ├── MapPlaceholder.jsx          # Static map UI with animated pins
│   │   │   └── Toast.jsx                   # Fixed-position toast notification
│   │   │
│   │   ├── user/                           # User-side components
│   │   │   ├── SearchHero.jsx              # Hero banner with live search input
│   │   │   ├── FilterBar.jsx               # Pill-button bed-type filter row
│   │   │   └── HospitalCard.jsx            # Hospital summary card with actions
│   │   │
│   │   └── hospital/                       # Hospital-side components
│   │       ├── HospitalLayout.jsx          # Auth guard + sidebar layout wrapper
│   │       └── HospitalSidebar.jsx         # Sticky sidebar nav for hospital portal
│   │
│   └── pages/
│       ├── user/
│       │   ├── HomePage.jsx                # Search + filter + stats + hospital grid
│       │   └── HospitalDetailPage.jsx      # Full detail: beds, contact, map, actions
│       │
│       └── hospital/
│           ├── LoginPage.jsx               # Login form (UI only, any creds work)
│           ├── DashboardPage.jsx           # Stats, occupancy bars, quick actions, table
│           ├── UpdateBedsPage.jsx          # Number-input form for bed counts
│           ├── BedStatusPage.jsx           # Table with per-row inline edit
│           └── ActivityLogPage.jsx         # Timeline of bed update history
│
└── package.json
```

---

## Routes

| Path                    | Module   | Description                       |
|-------------------------|----------|-----------------------------------|
| `/`                     | User     | Home — search, filter, grid       |
| `/hospital/:id`         | User     | Hospital detail page              |
| `/hospital/login`       | Hospital | Login form                        |
| `/hospital/dashboard`   | Hospital | Dashboard with stats + charts     |
| `/hospital/update`      | Hospital | Update bed availability form      |
| `/hospital/status`      | Hospital | Bed status table with inline edit |
| `/hospital/log`         | Hospital | Activity / update log timeline    |

---

## Status Colour System

| Status   | Trigger                    | CSS Variable        |
|----------|----------------------------|---------------------|
| 🟢 Green  | `availableBeds > 20`       | `--status-green`    |
| 🟡 Yellow | `0 < availableBeds <= 20`  | `--status-yellow`   |
| 🔴 Red    | `availableBeds === 0`      | `--status-red`      |

Logic: `src/data/hospitals.js → deriveStatus(available)`

---

## Backend Integration Guide

All integration points are marked `// TODO:` in the source.

### Replace Mock Data

| File                       | API Endpoint                              |
|----------------------------|-------------------------------------------|
| `src/data/hospitals.js`    | `GET /api/hospitals?city=&bedType=`       |
| `src/data/activityLog.js`  | `GET /api/hospital/:id/activity`          |
| `DashboardPage.jsx` STATS  | `GET /api/hospital/me/stats`              |
| `BedStatusPage.jsx` rows   | `GET /api/hospital/me/beds`               |

### Form Submissions

| Hook / File           | API Endpoint                              |
|-----------------------|-------------------------------------------|
| `useBedForm.js`       | `POST /api/hospital/:id/beds`             |
| `useBedStatus.js`     | `PATCH /api/hospital/me/beds/:type`       |
| `LoginPage.jsx`       | `POST /api/auth/login`                    |

### Authentication Steps

1. Replace `AppContext.js login()` with JWT fetch
2. Wrap hospital routes in a `<PrivateRoute>` component in `App.jsx`
3. Store token in `httpOnly` cookie (recommended) or `localStorage`
4. Attach `Authorization: Bearer <token>` via Axios interceptor

### Recommended Libraries

| Purpose       | Library                               |
|---------------|---------------------------------------|
| Data fetching | `@tanstack/react-query`               |
| Forms         | `react-hook-form`                     |
| Maps          | `react-leaflet` + `leaflet`           |
| Charts        | `recharts` or `chart.js`              |
| HTTP client   | `axios`                               |

---

## Design System

- **Fonts:** Syne (display) + Mulish (body)
- **Theme:** Dark navy `#0c1a2e` with teal `#00d4b4` accents
- **All tokens:** `src/styles/global.css :root` — single source of truth
