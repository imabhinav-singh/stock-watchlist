import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import {
  HoldingsPage,
  MarketOverview,
  OrderConfirmation,
  OrdersPage,
  PriceAlerts,
  WatchlistsPage,
} from "../pages";
import { usePortfolioStore } from "../store/portfolioStore";
import type { TradeOrder } from "../types";
import { ROUTE_PATHS } from "./paths";

interface AppRoutesProps {
  onTrade: (symbol: string) => void;
}

const AppRoutes = ({ onTrade }: AppRoutesProps) => {
  const location = useLocation();
  const balancePaise = usePortfolioStore((state) => state.balancePaise);
  const orders = usePortfolioStore((state) => state.orders);

  return (
    <Routes>
      <Route
        path={ROUTE_PATHS.home}
        element={<Navigate to={ROUTE_PATHS.watchlists} replace />}
      />
      <Route
        path={ROUTE_PATHS.watchlists}
        element={<WatchlistsPage onTrade={onTrade} />}
      />
      <Route path={ROUTE_PATHS.market} element={<MarketOverview />} />
      <Route
        path={ROUTE_PATHS.holdings}
        element={<HoldingsPage balancePaise={balancePaise} onTrade={onTrade} />}
      />
      <Route
        path={ROUTE_PATHS.orders}
        element={<OrdersPage balancePaise={balancePaise} orders={orders} />}
      />
      <Route path={ROUTE_PATHS.alerts} element={<PriceAlerts />} />
      <Route
        path={ROUTE_PATHS.orderConfirmation}
        element={
          <OrderConfirmation
            order={
              (location.state as { order?: TradeOrder } | null)?.order ?? null
            }
            balancePaise={balancePaise}
          />
        }
      />
      <Route
        path={ROUTE_PATHS.notFound}
        element={<Navigate to={ROUTE_PATHS.watchlists} replace />}
      />
    </Routes>
  );
};

export default AppRoutes;
