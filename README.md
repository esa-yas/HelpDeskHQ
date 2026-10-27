# HelpDeskHQ

Internal helpdesk for a small support team. Tickets, customers, and teammates live in the browser.

## Setup

Requires Node 20 or newer.

```bash
npm install
```

## Scripts

```bash
npm run dev        # local app at http://localhost:5173
npm run build      # production bundle
npm run preview    # serve the production bundle
npm run lint       # ESLint
npm run typecheck  # TypeScript (no emit)
npm test           # Vitest, headless
```

## Sign in

Use any demo account. Password for all of them is `desk123`.

| Role   | Email                    |
| ------ | ------------------------ |
| Admin  | maya@helpdeskhq.com      |
| Agent  | jordan@helpdeskhq.com    |
| Viewer | priya@helpdeskhq.com     |

Admins can manage the team. Agents can create and update tickets and contacts. Viewers can look, not change.

Data is seeded on first load and stored in `localStorage`. Clear site data in the browser if you want a fresh workspace.

## Workspace

Tickets can be filtered by status, priority, assignee, and channel, then exported to CSV. Admins manage the team; agents handle the queue; viewers can inspect without editing.

Theme is stored per user and updates immediately.
