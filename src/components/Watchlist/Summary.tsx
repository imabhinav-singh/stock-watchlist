import { Activity, TrendingUp, Wallet } from "lucide-react";
import { Typography } from "antd";
import { STOCKS } from "../../constants/stocks";
import { useMarketStore } from "../../store/marketStore";
import { Watchlist } from "../../types";
import { PerformanceValue, SummaryCard, SummaryGrid } from "../styles";
import { SummaryIcon } from "./styles";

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
        <Typography.Text type="secondary">Advancing stocks</Typography.Text>
        <PerformanceValue level={3} $positive>
          {gainers}
          <Typography.Text type="secondary"> / {STOCKS.length}</Typography.Text>
        </PerformanceValue>
        <Typography.Text type="secondary">
          Compared with previous close
        </Typography.Text>
      </SummaryCard>
      <SummaryCard>
        <SummaryIcon>
          <Activity size={18} />
        </SummaryIcon>
        <Typography.Text type="secondary">Declining stocks</Typography.Text>
        <PerformanceValue level={3} $positive={false}>
          {losers}
          <Typography.Text type="secondary"> / {STOCKS.length}</Typography.Text>
        </PerformanceValue>
        <Typography.Text type="secondary">
          Compared with previous close
        </Typography.Text>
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
        <Typography.Text type="secondary">Tracked instruments</Typography.Text>
        <Typography.Text strong>
          {new Set(watchlists.flatMap((w) => w.stocks)).size}
          <Typography.Text type="secondary"> / {STOCKS.length}</Typography.Text>
        </Typography.Text>
        <Typography.Text type="secondary">Across all watchlists</Typography.Text>
      </SummaryCard>
      <MarketSummary />
    </SummaryGrid>
  );
};

export default Summary;
