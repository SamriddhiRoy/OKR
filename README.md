# Mini OKR Tracker (Objectives & Key Results)

A tiny, professional OKR tracker to set company goals, add measurable key results, and see auto-calculated progress.

## Tech
- Backend: Node.js + Express (CORS enabled, JSON file persistence)
- Frontend: React + Vite

## Features
- Set company/team goals (title, owner, description)
- Add measurable Key Results (number or percent)
- Auto-calculated progress:
  - KR progress: number = current/target, percent = current% (0–100)
  - Goal progress: weighted average of all KRs (equal weight by default)
- Edit goals, update KR current/target, delete items

## Getting Started

Prerequisites:
- Node.js 16+
  

Install and run (two terminals recommended):

Terminal 1 – Server:
```bash
cd server
npm install
npm start
# server on http://localhost:4000
```

Terminal 2 – Client:
```bash
cd client
npm install
npm run dev
# client on http://localhost:5173
```

Open the client URL in your browser and start creating goals and key results.

## API Overview (Base: http://localhost:4000/api)
- GET `/goals` → list goals (includes computed progress)
- GET `/goals/:id`
- POST `/goals` { title, description?, owner? }
- PUT `/goals/:id` { title?, description?, owner? }
- DELETE `/goals/:id`
- POST `/goals/:id/key-results` { title, metricType: "number"|"percent", target?, current?, unit?, weight? }
- PUT `/goals/:id/key-results/:krId` { title?, metricType?, target?, current?, unit?, weight? }
- DELETE `/goals/:id/key-results/:krId`

Data is stored in `server/data/db.json`.

## Notes
- Progress is computed on read; it's not stored permanently.
- For percent KRs, target is fixed at 100; enter current as 0–100.


