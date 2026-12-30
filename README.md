# Marketdesk — Simulated Stock Trading Dashboard

A frontend-only stock-market dashboard built with React, TypeScript and Vite. It demonstrates watchlists, a simulated live market feed, buy/sell orders, portfolio tracking, order history and price alerts. It does **not** connect to an exchange, broker or real market-data provider.

## Features

### 1. Watchlists
- Create, rename, delete and switch between multiple watchlists.
- Add and remove supported instruments; duplicate symbols are prevented within a list.
- Reorder stocks with drag-and-drop, including keyboard interaction.
- Open a prefilled Buy/Sell ticket from a stock row.
- Persist watchlist state in browser storage and synchronize changes between tabs on a best-effort basis.

### 2. Live market
- Displays LTP, absolute change and percentage change for ten predefined Indian equities.
- A single simulated feed updates one instrument per tick, with a default rate of 60 ticks per second.
- Price cells briefly indicate upward and downward movements; reduced-motion preferences are respected.
- Watchlists, holdings and alerts use the same quote store.

### 3. Buy/Sell ticket
- Place simulated market Buy and Sell orders using the latest LTP at submission time.
- The demo wallet starts at ₹10,00,000.00.
- Buy orders check available balance and update weighted-average cost; Sell orders check available quantity and credit proceeds.
- Quantity must be a positive whole number. Validation appears inline.
- A submission lock prevents a rapid double click from creating duplicate orders.
- Successful orders navigate to an order confirmation page.

### 4. Holdings
- Shows open positions with quantity, average cost, LTP, current value and unrealized P&L in rupees and percent.
- Portfolio summary shows total invested amount, current value and total P&L.
- Sort positions by P&L, symbol or current value. P&L descending is the default.
- Select a position to open its prefilled Buy/Sell ticket. Positions sold down to zero are removed.
- Holdings and wallet state persist across reloads.

### 5. Order history
- Lists executed simulated orders, newest first, including side, symbol, quantity, execution price, total and time.
- Order history is stored with the portfolio state in browser storage.

### 6. Price alerts
- Create one-shot above/below price alerts for supported instruments.
- Alerts trigger when the shared simulated quote crosses the target, not merely when it is already beyond the target.
- Triggered status and trigger details persist; transient toast notifications are session-only and are not replayed after reload.
- Active and triggered alerts can be reviewed and deleted.

## Supported instruments

`RELIANCE`, `TCS`, `INFY`, `HDFCBANK`, `ICICIBANK`, `SBIN`, `ITC`, `LT`, `BHARTIARTL`, `AXISBANK`.

## Requirements

- Node.js 18.18 or later (Node.js 20 LTS recommended)
- npm

## Run locally

From the project root:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Test and production build

```bash
npm test
npm run build
npm run preview
```

`npm run build` runs the TypeScript project build and then creates the production bundle in `dist/`. `npm run preview` serves that bundle locally for a production-like check.

## Key design decisions

- **React + TypeScript + Vite:** a client-side SPA with a fast local development server and static production output; no Next.js or backend is required.
- **Zustand stores by domain:** market quotes, portfolio/orders, watchlists and alerts are kept in focused stores so features share state without prop-drilling.
- **Integer paise for money:** prices, order totals and wallet arithmetic use integer paise to avoid floating-point currency drift. Display formatting converts values to rupees.
- **One shared market feed:** the mock ticker updates a single symbol at a time. Components select the quote they need; holding/market rows are memoized to limit unrelated row renders. The feed is simulated and randomized, not a source of real-time exchange data.
- **Derived portfolio values:** current value and unrealized P&L are calculated from persisted holdings and the latest shared LTP rather than separately persisted, potentially stale totals.
- **Browser persistence:** localStorage stores user state. Market quotes and transient alert toasts are intentionally not persisted. Storage is local to the browser and is not a secure or multi-user database.
- **SPA routing:** React Router handles page navigation. Netlify and Vercel rewrite rules are included so direct navigation and refreshes on app routes serve `index.html`.

## Persistence keys

- Watchlists: `marketdesk:watchlists:v1` (see `src/services/persistence.ts`)
- Wallet, holdings and orders: `marketdesk:portfolio:v1`
- Price alerts: `marketdesk:price-alerts:v1`

Use the browser's application/storage tools to clear these keys and reset the demo state. Clearing portfolio storage restores the initial ₹10,00,000 wallet on the next load.

## Deployment

The app is a static Vite site. Build command: `npm run build`. Publish/output directory: `dist`.

### Netlify
1. Push this project to a Git repository.
2. In Netlify, choose **Add new site → Import an existing project** and connect the repository.
3. Set build command to `npm run build` and publish directory to `dist` (the included `netlify.toml` also supplies these settings).
4. Deploy. Netlify will provide a public URL; open it and refresh `/watchlists`, `/market`, `/holdings`, `/orders` and `/alerts` to verify SPA routing.

### Vercel
1. Push this project to a Git repository.
2. Import the repository in Vercel. Select the Vite framework preset if it is not detected automatically.
3. Set build command to `npm run build` and output directory to `dist` (the included `vercel.json` supplies the SPA fallback rewrite).
4. Deploy and test direct navigation/refresh on each route.

A public deployment URL cannot be embedded until the repository is deployed from an account with hosting access. Add the generated URL to the submission once deployment succeeds.

## Walkthrough recording checklist

Record a 3–5 minute screen walkthrough (Loom or desktop screen recorder) with the browser window and app visible. Use the following sequence:

1. **Watchlists:** create a list, add two instruments, reorder one (show keyboard or drag interaction), then open a stock's ticket.
2. **Live market:** show the LTP changing and the up/down price flash.
3. **Buy:** place a small Buy order; show the confirmation and updated wallet/holding.
4. **Holdings:** show average cost, current value and P&L; change the sort order; open a holding's ticket.
5. **Sell and validation:** attempt to sell more than held to show the inline error, then sell a valid quantity. If possible, show the holding disappearing after selling its remaining quantity.
6. **Order history:** show the Buy and Sell records in newest-first order.
7. **Price alerts:** create an above or below alert near the current LTP and show the trigger/toast if it fires during recording. If it does not trigger in time, explain that the feed is simulated and show the active/triggered alert UI instead.
8. **Persistence:** refresh the page and show that watchlists, wallet, holdings, orders and alert status remain.

Before recording, reset browser storage if you want a clean starting wallet and empty portfolio. Avoid exposing personal browser tabs, account details or notifications in the recording.

## Known limitations

- All prices and executions are simulated in the browser; no real broker, exchange, server or authentication is involved.
- Browser localStorage is device/browser-specific and can be cleared by the user. It is not shared across devices.
- Market quotes are randomized and each browser session runs its own feed; separate tabs may not have identical quote sequences.
- This is a portfolio/trading UI demonstration, not investment advice or a production trading system.
