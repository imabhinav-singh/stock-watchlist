export interface Stock {
  symbol: string;
  name: string;
  initialPrice: number; // integer paise
}

export interface Watchlist {
  id: string;
  name: string;
  stocks: string[];
  createdAt: number;
  updatedAt: number;
  direction: "up" | "down" | "flat";
  sequence: number;
}

export interface MarketQuote {
  symbol: string;
  lastPrice: number;
  previousClose: number;
  updatedAt: number;
  direction: "up" | "down" | "flat";
  sequence: number;
}

export type TicketSide = "BUY" | "SELL";

export interface PersistedState {
  version: 1;
  revision: number;
  activeWatchlistId: string;
  watchlists: Watchlist[];
}
