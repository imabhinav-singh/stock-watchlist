import { memo, useMemo, useState } from "react";
import { Button, Select, Typography } from "antd";
import { ArrowUpDown, BriefcaseBusiness } from "lucide-react";
import { useMarketStore } from "../../store/marketStore";
import { usePortfolioStore } from "../../store/portfolioStore";
import type { Holding } from "../../types";
import { formatPrice } from "../../utils";
import {
  Disclaimer,
  EmptyIcon,
  EmptyState,
  PerformanceText,
  PerformanceValue,
  StatusDot,
} from "../styles";
import {
  HoldingInstrument,
  HoldingLiveRow,
  HoldingNumber,
  HoldingPnl,
  HoldingTradeHint,
  HoldingsEmptyPanel,
  HoldingsFooter,
  HoldingsLiveHeader,
  HoldingsPanel,
  HoldingsSummaryCard,
  HoldingsSummaryGrid,
  HoldingsToolbar,
} from "./styles";

type SortKey = "pnl" | "symbol" | "value";

const money = (value: number) => formatPrice(value);
const signed = (value: number) =>
  `${value >= 0 ? "+" : "−"}${formatPrice(Math.abs(value))}`;

const HoldingRow = memo(function HoldingRow({
  holding,
  onTrade,
}: {
  holding: Holding;
  onTrade: (symbol: string) => void;
}) {
  const quote = useMarketStore((state) => state.quotes[holding.symbol]);
  const lastPrice = quote?.lastPrice ?? holding.averagePricePaise;
  const invested = holding.quantity * holding.averagePricePaise;
  const currentValue = holding.quantity * lastPrice;
  const pnl = currentValue - invested;
  const pnlPercent = invested > 0 ? (pnl / invested) * 100 : 0;

  return (
    <HoldingLiveRow
      type="text"
      block
      onClick={() => onTrade(holding.symbol)}
      aria-label={`Trade ${holding.symbol}. Profit and loss ${signed(pnl)}. Current value ${money(currentValue)}.`}
    >
      <HoldingInstrument>
        <Typography.Text strong>{holding.symbol}</Typography.Text>
        <Typography.Text type="secondary">
          {holding.quantity} shares · Avg. {money(holding.averagePricePaise)}
        </Typography.Text>
      </HoldingInstrument>
      <HoldingNumber>{money(lastPrice)}</HoldingNumber>
      <HoldingNumber>{money(currentValue)}</HoldingNumber>
      <HoldingPnl $positive={pnl >= 0}>
        <Typography.Text strong>{signed(pnl)}</Typography.Text>
        <Typography.Text>
          {pnl >= 0 ? "+" : ""}
          {pnlPercent.toFixed(2)}%
        </Typography.Text>
      </HoldingPnl>
      <HoldingTradeHint>Trade →</HoldingTradeHint>
    </HoldingLiveRow>
  );
});

const HoldingsPortfolio = ({
  onTrade,
}: {
  onTrade: (symbol: string) => void;
}) => {
  const holdings = usePortfolioStore((state) => state.holdings);
  const quotes = useMarketStore((state) => state.quotes);
  const [sortKey, setSortKey] = useState<SortKey>("pnl");
  const [sortDirection, setSortDirection] = useState<"desc" | "asc">("desc");

  const positions = useMemo(() => Object.values(holdings), [holdings]);
  const totals = useMemo(
    () =>
      positions.reduce(
        (acc, holding) => {
          const invested = holding.quantity * holding.averagePricePaise;
          const lastPrice =
            quotes[holding.symbol]?.lastPrice ?? holding.averagePricePaise;
          acc.invested += invested;
          acc.current += holding.quantity * lastPrice;
          return acc;
        },
        { invested: 0, current: 0 },
      ),
    [positions, quotes],
  );
  const pnl = totals.current - totals.invested;
  const pnlPercent = totals.invested > 0 ? (pnl / totals.invested) * 100 : 0;

  const sorted = useMemo(
    () =>
      [...positions].sort((a, b) => {
        const aPrice = quotes[a.symbol]?.lastPrice ?? a.averagePricePaise;
        const bPrice = quotes[b.symbol]?.lastPrice ?? b.averagePricePaise;
        let result = 0;
        if (sortKey === "symbol") result = a.symbol.localeCompare(b.symbol);
        if (sortKey === "value")
          result = b.quantity * bPrice - a.quantity * aPrice;
        if (sortKey === "pnl")
          result =
            b.quantity * (bPrice - b.averagePricePaise) -
            a.quantity * (aPrice - a.averagePricePaise);
        return sortDirection === "desc" ? result : -result;
      }),
    [positions, quotes, sortKey, sortDirection],
  );

  if (!positions.length) {
    return (
      <HoldingsEmptyPanel>
        <EmptyState>
          <EmptyIcon>
            <BriefcaseBusiness size={24} />
          </EmptyIcon>
          <Typography.Title level={5}>No holdings yet</Typography.Title>
          <Typography.Paragraph type="secondary">
            Buy a stock from your watchlist or the live market to see your
            portfolio here.
          </Typography.Paragraph>
        </EmptyState>
      </HoldingsEmptyPanel>
    );
  }

  return (
    <>
      <HoldingsSummaryGrid>
        <HoldingsSummaryCard>
          <Typography.Text type="secondary">Total invested</Typography.Text>
          <Typography.Title level={4}>
            {money(totals.invested)}
          </Typography.Title>
          <Typography.Text type="secondary">
            Cost basis of open positions
          </Typography.Text>
        </HoldingsSummaryCard>
        <HoldingsSummaryCard>
          <Typography.Text type="secondary">Current value</Typography.Text>
          <Typography.Title level={4}>{money(totals.current)}</Typography.Title>
          <Typography.Text type="secondary">
            Based on latest simulated prices
          </Typography.Text>
        </HoldingsSummaryCard>
        <HoldingsSummaryCard>
          <Typography.Text type="secondary">Total P&amp;L</Typography.Text>
          <PerformanceValue level={4} $positive={pnl >= 0}>
            {signed(pnl)}
          </PerformanceValue>
          <PerformanceText $positive={pnl >= 0}>
            {pnl >= 0 ? "+" : ""}
            {pnlPercent.toFixed(2)}% overall return
          </PerformanceText>
        </HoldingsSummaryCard>
      </HoldingsSummaryGrid>
      <HoldingsPanel>
        <HoldingsToolbar>
          <div>
            <Typography.Text strong>Open positions</Typography.Text>
            <span>
              {positions.length} {positions.length === 1 ? "stock" : "stocks"}
            </span>
          </div>
          <div>
            <Typography.Text type="secondary">Sort by</Typography.Text>
            <Select
              aria-label="Sort holdings by"
              value={sortKey}
              options={[
                { value: "pnl", label: "P&L" },
                { value: "symbol", label: "Symbol" },
                { value: "value", label: "Current value" },
              ]}
              onChange={(value: SortKey) => {
                setSortKey(value);
                setSortDirection(value === "symbol" ? "asc" : "desc");
              }}
            />
            <Button
              type="default"
              icon={<ArrowUpDown size={15} />}
              onClick={() =>
                setSortDirection((direction) =>
                  direction === "desc" ? "asc" : "desc",
                )
              }
              aria-label={`Sort ${sortDirection === "desc" ? "ascending" : "descending"}`}
            ></Button>
          </div>
        </HoldingsToolbar>
        <HoldingsLiveHeader>
          <Typography.Text type="secondary">INSTRUMENT</Typography.Text>
          <Typography.Text type="secondary">LAST PRICE</Typography.Text>
          <Typography.Text type="secondary">CURRENT VALUE</Typography.Text>
          <Typography.Text type="secondary">UNREALIZED P&amp;L</Typography.Text>
          <span />
        </HoldingsLiveHeader>
        <div>
          {sorted.map((holding) => (
            <HoldingRow
              key={holding.symbol}
              holding={holding}
              onTrade={onTrade}
            />
          ))}
        </div>
        <HoldingsFooter>
          <Typography.Text type="secondary">
            <StatusDot /> Live simulated prices
          </Typography.Text>
          <Typography.Text type="secondary">
            Select a position to open its Buy/Sell ticket
          </Typography.Text>
        </HoldingsFooter>
      </HoldingsPanel>
      <Disclaimer type="secondary">
        P&amp;L is unrealized and excludes fees, taxes and slippage. Market data
        is simulated for demonstration purposes only.
      </Disclaimer>
    </>
  );
};

export default HoldingsPortfolio;
