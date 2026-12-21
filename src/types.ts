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
}

export interface MarketQuote {
  symbol: string;
  lastPrice: number; // integer paise
  previousClose: number;
  updatedAt: number;
  direction: "up" | "down" | "flat";
  sequence: number;
}

export type TicketSide = "BUY" | "SELL";

export interface TradeOrder {
  id: string;
  symbol: string;
  side: TicketSide;
  quantity: number;
  pricePaise: number;
  totalPaise: number;
  createdAt: number;
}

export interface Holding {
  symbol: string;
  quantity: number;
  averagePricePaise: number;
}

export interface PortfolioState {
  version: 1;
  balancePaise: number;
  holdings: Record<string, Holding>;
  orders: TradeOrder[];
}

export interface PersistedState {
  version: 1;
  revision: number;
  activeWatchlistId: string;
  watchlists: Watchlist[];
}


export type AlertDirection = "above" | "below";
export type PriceAlertStatus = "active" | "triggered";

export interface PriceAlert {
  id: string;
  symbol: string;
  targetPricePaise: number;
  direction: AlertDirection;
  status: PriceAlertStatus;
  createdAt: number;
  triggeredAt?: number;
  triggeredPricePaise?: number;
}

export interface AlertToast {
  id: string;
  alertId: string;
  symbol: string;
  direction: AlertDirection;
  targetPricePaise: number;
  triggeredPricePaise: number;
}
