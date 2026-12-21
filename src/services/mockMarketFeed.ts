import { STOCKS } from "../constants/stocks";
import { useMarketStore } from "../store/marketStore";
import type { MarketQuote } from "../types";

let timer: number | undefined;

export function tickMarket(): void {
  const current = useMarketStore.getState().quotes;
  const now = Date.now();
  const updates: Record<string, MarketQuote> = {};

  for (const stock of STOCKS) {
    const quote = current[stock.symbol];
    // Bounded random movement, rounded to whole paise.
    const movement = Math.round(quote.lastPrice * (Math.random() * 0.002 - 0.001));
    updates[stock.symbol] = {
      ...quote,
      lastPrice: Math.max(1, quote.lastPrice + movement),
      updatedAt: now
    };
  }

  useMarketStore.getState().updateQuotes(updates);
}

export function startMarketFeed(intervalMs = 1000): () => void {
  if (timer !== undefined) return () => stopMarketFeed();
  timer = window.setInterval(tickMarket, intervalMs);
  return () => stopMarketFeed();
}

export function stopMarketFeed(): void {
  if (timer !== undefined) {
    window.clearInterval(timer);
    timer = undefined;
  }
}
