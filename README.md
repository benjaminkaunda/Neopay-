# NeoPay Dashboard

A React + TypeScript admin dashboard for payment operations, including transactions, payouts, escrow blocks, proof workflows, reporting, and security/admin views.

## Tech stack

- Vite
- React
- TypeScript
- Tailwind CSS
- shadcn/ui

## Getting started

```sh
git clone https://github.com/vuva745/neopay.git
cd neopay
npm install
npm run dev
```

## Build and lint

```sh
npm run lint
npm run build
```

## App tab guide

The main routes are defined in `src/App.tsx`, and sidebar navigation labels live in `src/components/layout/Sidebar.tsx`.

- `Overview` (`/`): high-level operational snapshot and key business metrics.
- `Live Transactions` (`/transactions`): real-time payment feed and transaction monitoring.
- `Payout Queue` (`/payouts`): payout processing, queue status, and payout lifecycle visibility.
- `Escrow & Blocks` (`/escrow`): escrow management, block activation flows, proof/export actions, and tabbed block variants.
- `Payment Methods` (`/payment-methods`): payment channel and method-level management views.
- `Loans & Credit` (`/loans`): lending and credit operations dashboard.
- `7-Layer Proof` (`/proof-center`): proof verification and trust/audit-oriented workflow screens.
- `Billing` (`/billing`): billing operations and charge tracking.
- `Analytics` (`/analytics`): aggregate trends and performance reporting views.
- `Reports` (`/reports`): report generation and historical insights.
- `API & Webhooks` (`/api`): integration and webhook management section.
- `Security & Admin` (`/security`): security controls, access/admin operations, and governance features.

## Configuration notes

### Runtime and tooling

- Node.js 18+ is recommended.
- Vite config is in `vite.config.ts`.
- TypeScript config is in `tsconfig.json` and `tsconfig.app.json`.
- ESLint config is in `eslint.config.js`.
- Tailwind config is in `tailwind.config.ts`.

### Routing and layout

- Add/edit routes in `src/App.tsx`.
- Add/edit sidebar menu entries in `src/components/layout/Sidebar.tsx`.
- Shared shell layout is handled by `src/components/layout/DashboardLayout.tsx`.

### Styling and UI system

- Global styles are in `src/index.css`.
- Reusable UI primitives are in `src/components/ui`.
- Dashboard-specific building blocks are in `src/components/dashboard`.

### Build/deploy basics

- Local dev: `npm run dev`
- Production build: `npm run build`
- Local production preview: `npm run preview`




