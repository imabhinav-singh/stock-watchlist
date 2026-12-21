export const ROUTE_PATHS = {
  home: "/",
  watchlists: "/watchlists",
  market: "/market",
  holdings: "/holdings",
  orders: "/orders",
  alerts: "/alerts",
  orderConfirmation: "/order-confirmation",
  notFound: "*",
} as const;

export const ROUTE_TITLES: Record<string, string> = {
  [ROUTE_PATHS.watchlists]: "Watchlists",
  [ROUTE_PATHS.market]: "Live market",
  [ROUTE_PATHS.holdings]: "Holdings",
  [ROUTE_PATHS.orders]: "Order history",
  [ROUTE_PATHS.alerts]: "Price alerts",
  [ROUTE_PATHS.orderConfirmation]: "Order confirmation",
};
