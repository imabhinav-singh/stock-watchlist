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
