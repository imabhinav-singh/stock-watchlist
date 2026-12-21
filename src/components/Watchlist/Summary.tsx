import { Activity, TrendingUp, Wallet } from "lucide-react";
import { STOCKS } from "../../constants/stocks";
import { useMarketStore } from "../../store/marketStore";
import { Watchlist } from "../../types";
import {
  PerformanceValue,
  SummaryCard,
  SummaryGrid,
  SummaryIcon,
} from "../styles";

const MarketSummary = () => {
  const quotes = useMarketStore((state) => state.quotes);
  const values = Object.values(quotes);
  const gainers = values.filter(
    (quote) => quote.lastPrice >= quote.previousClose,
  ).length;
  const losers = values.length - gainers;
  return (
    <>
      <SummaryCard>
        <SummaryIcon>
          <TrendingUp size={18} />
        </SummaryIcon>
        <span>Advancing stocks</span>
        <PerformanceValue $positive>
          {gainers}
          <small> / {STOCKS.length}</small>
        </PerformanceValue>
        <p>Compared with previous close</p>
      </SummaryCard>
      <SummaryCard>
        <SummaryIcon>
          <Activity size={18} />
        </SummaryIcon>
        <span>Declining stocks</span>
        <PerformanceValue $positive={false}>
          {losers}
          <small> / {STOCKS.length}</small>
        </PerformanceValue>
        <p>Compared with previous close</p>
      </SummaryCard>
    </>
  );
};

const Summary = ({ watchlists }: { watchlists: Watchlist[] }) => {
  return (
    <SummaryGrid>
      <SummaryCard>
        <SummaryIcon>
          <Wallet size={18} />
        </SummaryIcon>
        <span>Tracked instruments</span>
        <strong>
          {new Set(watchlists.flatMap((w) => w.stocks)).size}
          <small> / {STOCKS.length}</small>
        </strong>
        <p>Across all watchlists</p>
      </SummaryCard>
      <MarketSummary />
    </SummaryGrid>
  );
};

export default Summary;
