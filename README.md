# Marketdesk — React Watchlist

A frontend-only stock watchlist demo built with React, TypeScript and Vite.

## Requirements

- Node.js 18.18+ (Node 20 LTS recommended)
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

## Feature coverage

- Ten predefined Indian stocks.
- Multiple watchlists: create, rename, delete and switch.
- Add/remove stocks and prevent duplicates within a watchlist.
- Drag-and-drop sorting with keyboard support (Space, arrow keys, Space; Escape cancels).
- One centralized simulated market feed; quotes are keyed by symbol and shared by all watchlists.
- Integer-paise price representation and derived change / percentage.
- Watchlists persist to `localStorage`.
- Cross-tab watchlist synchronization via `BroadcastChannel`, with `storage` event fallback.
- Clicking a stock opens a prefilled simulated Buy/Sell ticket.
- Empty-state handling and responsive layout.

## Design notes

- Market quotes intentionally are not persisted. Each browser tab runs its own deterministic-shape, randomized mock feed.
- Watchlist state uses versioned snapshots and a revision counter. Simultaneous writes from multiple tabs use a best-effort last-write-wins approach; this is not a distributed conflict-free data store.
- The order ticket is demonstrative only. It does not submit orders or connect to a broker.
- The default watchlist is created when no valid saved state exists. At least one watchlist is retained.
- Browser storage can be unavailable or full; the app remains usable for the current session in that case.

## Suggested manual verification

1. Create two watchlists and add the same stock to both. Confirm its quote is identical in both.
2. Reorder rows while prices are moving and confirm each symbol keeps its own quote.
3. Remove a stock from one list, reload, and confirm it stays removed while remaining in the other list.
4. Open a second tab and make watchlist changes in either tab.
5. Use the keyboard drag handle: focus it, press Space, use arrow keys, press Space to drop, or Escape to cancel.
6. Click a row and confirm the ticket opens for the selected symbol.

## Feature 2 — Live Prices Mimic

- Live Market page lists all 10 instruments with LTP, absolute change and percentage change.
- Central feed defaults to 60 ticks/second (configurable in `src/services/mockMarketFeed.ts`).
- Each tick updates one symbol in round-robin order; quote objects for other symbols retain identity.
- `LivePriceRow` is memoized and subscribes to only its symbol's quote via Zustand selector.
- Price cells flash green for upward ticks and red for downward ticks; reduced-motion preference is respected.
- Returning to a visible tab applies a bounded catch-up burst after background timer throttling.
- Watchlist rows and the market overview consume the same `marketStore` quote source.

## Feature 3 — Buy / Sell ticket

- Simulated market orders execute at the latest integer-paise LTP read at submission time.
- Whole-share quantity validation, inline balance and holdings checks, and a synchronous submit lock prevent invalid or duplicate orders.
- The demo wallet starts at ₹10,00,000.00. Buys debit the wallet and update weighted-average holding cost; sells credit the proceeds and reduce or close the holding.
- Wallet balance, holdings and newest-first order history persist in `localStorage` under `marketdesk:portfolio:v1`.
- Successful orders navigate to a confirmation screen; holdings rows open the same prefilled ticket as watchlist rows.
- All prices, order values and wallet arithmetic are stored as integer paise to avoid floating-point currency drift.

## Feature 4 — Holdings Portfolio

- Holdings dashboard summarizes total invested cost, current market value, and unrealized P&L in rupees and percent.
- Positions update from the shared simulated market quote store; the portfolio totals and selected sort order respond to ticks.
- Sort by P&L (default, descending), symbol, or current value; the direction control toggles ascending/descending.
- Each position is a keyboard-accessible button that opens the existing Buy/Sell ticket prefilled for that symbol.
- Empty state appears when no open positions exist. Holdings continue to use the persisted portfolio store from Feature 3.
- Individual holding rows are memoized and subscribe only to their own symbol quote; the portfolio container handles aggregate totals and live sorting.

## Feature 5 — Price Alerts

- Create above/below target alerts for any of the ten supported instruments; target prices are validated and stored as integer paise.
- Alerts evaluate quote transitions from the same centralized `marketStore` fed by the simulated market ticker.
- A crossing changes an alert from `active` to `triggered` atomically and queues a toast; multiple alerts crossed by the same quote update each receive their own toast.
- Triggered state, trigger price and timestamp persist under `marketdesk:price-alerts:v1`; transient toast notifications are intentionally not persisted, so reloads never replay a toast.
- Active and triggered alerts are listed separately and can both be deleted. Deleting an alert also removes any pending toast for it.
- Each alert is one-shot: it cannot trigger again after crossing, including after a page reload.

### Suggested Feature 5 verification

1. Create an above alert for a stock at a target slightly above its displayed LTP; wait for a toast and confirm it moves to Triggered alerts.
2. Create a below alert at a target slightly below the displayed LTP; wait for the downward crossing and confirm the same behavior.
3. Create two targets for the same symbol that can be crossed by one upward/downward quote jump; confirm each toast appears.
4. Reload after an alert triggers; confirm it remains in Triggered alerts and no toast is replayed.
5. Delete an active alert before its target is crossed; confirm it never appears as triggered.
6. Try blank, zero, negative, non-numeric and more-than-two-decimal target values; confirm none can be saved.

## Styling architecture

The app uses `styled-components` for style injection. Styles are organized by responsibility under `src/styles/` (`base`, `market`, `trading`, `holdings`, and `alerts`) rather than a single global stylesheet. The existing class-based selectors are preserved during this first migration to avoid changing the UI; new and refactored components can define fully scoped `styled(...)` components alongside their JSX.

## Styling architecture

The UI uses `styled-components` for component-scoped styling:

- `src/styles/GlobalStyle.ts` contains only document-level defaults, CSS variables, font loading, and the reset.
- `src/styles/AppShell.ts` styles the main application shell and shared workspace layout.
- `src/styles/MarketPage.ts`, `HoldingsPage.ts`, and `AlertsPage.ts` scope feature-page styles to their respective React components.
- `src/styles/controls.ts` exports reusable `styled.button` primitives (`PrimaryButton`, `SecondaryButton`, and `IconButton`).

Feature components own their styled wrapper, so feature-specific selectors do not leak into unrelated pages.
