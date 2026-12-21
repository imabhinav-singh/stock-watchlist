import { STOCKS } from "../constants/stocks";
import { useMarketStore } from "../store/marketStore";
import type { MarketQuote } from "../types";

/**
 * One centralized feed. Each tick changes exactly one symbol, so components
 * selecting other quote objects retain referential equality and do not render.
 */
export const MARKET_FEED_CONFIG = {
  ticksPerSecond: 60,
  minMoveBps: 1, // 0.01%
  maxMoveBps: 8, // 0.08%
  flashDurationMs: 320,
} as const;

let timer: number | undefined;
let cursor = 0;
let sequence = 0;
let lastTickAt = 0;
let visibilityHandler: (() => void) | undefined;

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function makeTick(symbol: string, now: number): MarketQuote {
  const previous = useMarketStore.getState().quotes[symbol];
  const magnitudeBps = randomInt(
    MARKET_FEED_CONFIG.minMoveBps,
    MARKET_FEED_CONFIG.maxMoveBps,
  );
  const sign = Math.random() < 0.5 ? -1 : 1;
  // Integer arithmetic: basis-point movement is rounded to whole paise.
  const movement =
    Math.max(1, Math.round((previous.lastPrice * magnitudeBps) / 10000)) * sign;
  const lastPrice = Math.max(1, previous.lastPrice + movement);

  return {
    ...previous,
    lastPrice,
    updatedAt: now,
    direction: lastPrice > previous.lastPrice ? "up" : "down",
    sequence: ++sequence,
  };
}

export function tickMarket(): void {
  const stock = STOCKS[cursor % STOCKS.length];
  cursor = (cursor + 1) % STOCKS.length;
  const now = Date.now();
  lastTickAt = now;
  useMarketStore.getState().updateQuote(makeTick(stock.symbol, now));
}

export function startMarketFeed(
  ticksPerSecond = MARKET_FEED_CONFIG.ticksPerSecond,
): () => void {
  if (timer !== undefined) return stopMarketFeed;
  const safeRate = Math.max(1, Math.min(120, Math.floor(ticksPerSecond)));
  const intervalMs = 1000 / safeRate;
  lastTickAt = Date.now();

  timer = window.setInterval(tickMarket, intervalMs);

  // Browsers throttle background timers. On return, apply a bounded catch-up
  // burst so prices do not look stale, then resume the normal cadence.
  visibilityHandler = () => {
    if (document.visibilityState !== "visible") return;
    const elapsed = Date.now() - lastTickAt;
    const missedTicks = Math.min(
      safeRate * 5,
      Math.floor(elapsed / intervalMs),
    );
    for (let i = 0; i < missedTicks; i += 1) tickMarket();
  };
  document.addEventListener("visibilitychange", visibilityHandler);

  return stopMarketFeed;
}

export function stopMarketFeed(): void {
  if (timer !== undefined) {
    window.clearInterval(timer);
    timer = undefined;
  }
  if (visibilityHandler) {
    document.removeEventListener("visibilitychange", visibilityHandler);
    visibilityHandler = undefined;
  }
}

export function isMarketFeedRunning(): boolean {
  return timer !== undefined;
}
