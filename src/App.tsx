import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { startMarketFeed } from "./services/mockMarketFeed";
import { startPersistence } from "./services/persistence";
import { startPortfolioPersistence } from "./store/portfolioStore";
import AppRoutes from "./routes/AppRoutes";
import { ROUTE_PATHS } from "./routes/paths";
import { startPriceAlerts } from "./store/alertsStore";
import { TradingTicket } from "./components/TradingTicket/TradingTicket";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import { GlobalStyle } from "./styles/GlobalStyle";
import { AppShell } from "./styles/AppShell";
import PriceAlertToasts from "./components/Alerts/PriceAlertToasts";
import { MainContent, PageContent } from "./components/styles";

export default function App() {
  const navigate = useNavigate();
  const [ticketSymbol, setTicketSymbol] = useState<string | null>(null);

  useEffect(() => {
    const stopFeed = startMarketFeed();
    const stopSync = startPersistence();
    const stopPortfolioSync = startPortfolioPersistence();
    const stopAlerts = startPriceAlerts();
    return () => {
      stopFeed();
      stopSync();
      stopPortfolioSync();
      stopAlerts();
    };
  }, []);

  return (
    <>
      <GlobalStyle />
      <AppShell>
        <Sidebar />
        <MainContent>
          <Header />
          <PageContent>
            <AppRoutes onTrade={setTicketSymbol} />
          </PageContent>
        </MainContent>
        <PriceAlertToasts />
        {ticketSymbol && (
          <TradingTicket
            symbol={ticketSymbol}
            onClose={() => setTicketSymbol(null)}
            onSuccess={(order) => {
              setTicketSymbol(null);
              navigate(ROUTE_PATHS.orderConfirmation, { state: { order } });
            }}
          />
        )}
      </AppShell>
    </>
  );
}
