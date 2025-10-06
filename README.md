# CarSharing Tech Test (React + Vite + TS + Antd mobile + Zustand)

**Goal**: A minimal mobile-first app with three pages:

- **/settings** — feature flag toggles
- **/passenger** — passenger ride cards; the map is shown if `passengerRouteMap = true`
- **/driver** — driver ride cards; the map is shown if `driverRouteMapPreview = true`

UI: **antd-mobile**  
Feature flag state: **Zustand**  
Router: **react-router**  
Map: a simple **MapPlaceholder** with coordinates.

## Why Zustand for feature flags?

- **Lightweight** — perfect for small global state.
- **Simple logic**: `isEnabled/enable/disable`, easy to unit-test.
- **Straightforward context usage**: single store and a hook to read it anywhere.

## API (mock)

- `GET /api/health` → `{"status":"ok"}`
- `GET /api/flags` → `{ "passengerRouteMap": true, "driverRouteMapPreview": false }`
- `GET /api/rides?role=passenger|driver`
  ```json
  {
    "rides": [
      {
        "id": "r1",
        "role": "passenger",
        "from": "Kyiv",
        "to": "Fastiv",
        "when": "2025-09-27T08:30:00+03:00",
        "coords": { "lat": 50.4501, "lng": 30.5234 }
      },
      {
        "id": "r2",
        "role": "driver",
        "from": "Kyiv",
        "to": "Lviv",
        "when": "2025-09-27T12:15:00+03:00",
        "coords": { "lat": 49.8397, "lng": 24.0297 }
      }
    ]
  }
  ```

# Local Setup & Run Guide

## Prerequisites

- **Node.js 22.20.0**
- **npm 10.9.3**
- Free ports:
  - **3000** — Vite dev/preview server
  - **8000** — Mock API (Express)

## Installation

```bash
npm install
```

## Run locally (development)

```bash
npm run start
```

- Frontend: `http://localhost:3000`
- Api mock: `http://localhost:8000`.

### Alternative flows

Only frontend (without mock):

```bash
npm run dev
```

Only mock API (single run):

```bash
npm run mock
```

Mock API in watch mode (auto-restart on changes):

```bash
npm run mock:watch
```

## Build & Preview production bundle

Build:

```bash
npm run build
```

Preview built `dist/` locally:

```bash
npm run preview
```

## Tests

```bash
npm run test
```
