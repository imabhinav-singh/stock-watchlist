import { Activity, TrendingUp, Wallet } from "lucide-react";
import { STOCKS } from "../../constants/stocks";
import { useMarketStore } from "../../store/marketStore";
import { Watchlist } from "../../types";

const MarketSummary = () => {
  const quotes = useMarketStore((state) => state.quotes);
  const values = Object.values(quotes);
  const gainers = values.filter(
    (quote) => quote.lastPrice >= quote.previousClose,
  ).length;
  const losers = values.length - gainers;
  return (
    <>
      <div className="summary-card">
        <div className="summary-icon">
          <TrendingUp size={18} />
        </div>
        <span>Advancing stocks</span>
        <strong className="positive">
          {gainers}
          <small> / {STOCKS.length}</small>
        </strong>
        <p>Compared with previous close</p>
      </div>
      <div className="summary-card">
        <div className="summary-icon">
          <Activity size={18} />
        </div>
        <span>Declining stocks</span>
        <strong className="negative">
          {losers}
          <small> / {STOCKS.length}</small>
        </strong>
        <p>Compared with previous close</p>
      </div>
    </>
  );
};

const Summary = ({ watchlists }: { watchlists: Watchlist[] }) => {
  return (
    <div className="summary-grid">
      <div className="summary-card">
        <div className="summary-icon">
          <Wallet size={18} />
        </div>
        <span>Tracked instruments</span>
        <strong>
          {new Set(watchlists.flatMap((w) => w.stocks)).size}
          <small> / {STOCKS.length}</small>
        </strong>
        <p>Across all watchlists</p>
      </div>
      <MarketSummary />
    </div>
  );
};

export default Summary;
