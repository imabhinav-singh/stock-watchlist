import { create } from "zustand";
import type { MarketQuote } from "../types";
import { STOCKS } from "../constants/stocks";

interface MarketState {
  quotes: Record<string, MarketQuote>;
  updateQuote: (quote: MarketQuote) => void;
  updateQuotes: (quotes: Record<string, MarketQuote>) => void;
}

const initialQuotes = Object.fromEntries(
  STOCKS.map((stock) => [
    stock.symbol,
    {
      symbol: stock.symbol,
      lastPrice: stock.initialPrice,
      previousClose: stock.initialPrice,
      updatedAt: Date.now(),
      direction: "flat" as const,
      sequence: 0,
    },
  ]),
);

export const useMarketStore = create<MarketState>((set) => ({
  quotes: initialQuotes,
  updateQuote: (quote) =>
    set((state) => ({
      quotes: { ...state.quotes, [quote.symbol]: quote },
    })),
  updateQuotes: (quotes) =>
    set((state) => ({ quotes: { ...state.quotes, ...quotes } })),
}));
