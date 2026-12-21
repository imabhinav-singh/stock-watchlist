import { memo, useCallback, useMemo, useState } from "react";
import { BriefcaseBusiness, ArrowUpDown } from "lucide-react";
import { useMarketStore } from "../../store/marketStore";
import { usePortfolioStore } from "../../store/portfolioStore";
import type { Holding } from "../../types";
import { formatPrice } from "../../utils";
import { HoldingsPage } from "../../styles/HoldingsPage";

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
    <button
      type="button"
      className="holding-live-row"
      onClick={() => onTrade(holding.symbol)}
      aria-label={`Trade ${holding.symbol}. Profit and loss ${signed(pnl)}. Current value ${money(currentValue)}.`}
    >
      <span className="holding-instrument">
        <strong>{holding.symbol}</strong>
        <small>
          {holding.quantity} shares · Avg. {money(holding.averagePricePaise)}
        </small>
      </span>
      <span className="holding-number">{money(lastPrice)}</span>
      <span className="holding-number">{money(currentValue)}</span>
      <span className={`holding-pnl ${pnl >= 0 ? "positive" : "negative"}`}>
        <strong>{signed(pnl)}</strong>
        <small>
          {pnl >= 0 ? "+" : ""}
          {pnlPercent.toFixed(2)}%
        </small>
      </span>
      <span className="holding-trade-hint">Trade →</span>
    </button>
  );
});

export function HoldingsPortfolio({
  onTrade,
}: {
  onTrade: (symbol: string) => void;
}) {
  const holdings = usePortfolioStore((state) => state.holdings);
  // The parent observes quote changes for live totals and sorting; memoized rows
  // independently subscribe to only their own symbol's quote.
  const quotes = useMarketStore((state) => state.quotes);
  const [sortKey, setSortKey] = useState<SortKey>("pnl");
  const [sortDirection, setSortDirection] = useState<"desc" | "asc">("desc");

  const positions = useMemo(() => Object.values(holdings), [holdings]);
  const totals = useMemo(
    () =>
      positions.reduce(
        (acc, holding) => {
          const invested = holding.quantity * holding.averagePricePaise;
          const ltp =
            quotes[holding.symbol]?.lastPrice ?? holding.averagePricePaise;
          const current = holding.quantity * ltp;
          acc.invested += invested;
          acc.current += current;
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
            b.quantity * bPrice -
            b.quantity * b.averagePricePaise -
            (a.quantity * aPrice - a.quantity * a.averagePricePaise);
        return sortDirection === "desc" ? result : -result;
      }),
    [positions, quotes, sortKey, sortDirection],
  );

  const changeSort = useCallback(
    (key: SortKey) => {
      if (sortKey === key)
        setSortDirection((direction) =>
          direction === "desc" ? "asc" : "desc",
        );
      else {
        setSortKey(key);
        setSortDirection(key === "symbol" ? "asc" : "desc");
      }
    },
    [sortKey],
  );

  if (!positions.length) {
    return (
      <HoldingsPage>
        <section className="holdings-empty portfolio-panel">
          <div className="empty-state">
            <div className="empty-icon">
              <BriefcaseBusiness size={24} />
            </div>
            <h3>No holdings yet</h3>
            <p>
              Buy a stock from your watchlist or the live market to see your
              portfolio here.
            </p>
          </div>
        </section>
      </HoldingsPage>
    );
  }

  return (
    <HoldingsPage>
      <div className="holdings-summary-grid">
        <div className="holdings-summary-card">
          <span>Total invested</span>
          <strong>{money(totals.invested)}</strong>
          <small>Cost basis of open positions</small>
        </div>
        <div className="holdings-summary-card">
          <span>Current value</span>
          <strong>{money(totals.current)}</strong>
          <small>Based on latest simulated prices</small>
        </div>
        <div className="holdings-summary-card">
          <span>Total P&amp;L</span>
          <strong className={pnl >= 0 ? "positive" : "negative"}>
            {signed(pnl)}
          </strong>
          <small className={pnl >= 0 ? "positive" : "negative"}>
            {pnl >= 0 ? "+" : ""}
            {pnlPercent.toFixed(2)}% overall return
          </small>
        </div>
      </div>
      <section className="portfolio-panel holdings-live-panel">
        <div className="holdings-toolbar">
          <div>
            <strong>Open positions</strong>
            <span>
              {positions.length} {positions.length === 1 ? "stock" : "stocks"}
            </span>
          </div>
          <label>
            Sort by
            <select
              value={sortKey}
              onChange={(e) => {
                setSortKey(e.target.value as SortKey);
                setSortDirection(e.target.value === "symbol" ? "asc" : "desc");
              }}
            >
              <option value="pnl">P&amp;L</option>
              <option value="symbol">Symbol</option>
              <option value="value">Current value</option>
            </select>
            <button
              className="icon-button holdings-sort-direction"
              onClick={() =>
                setSortDirection((d) => (d === "desc" ? "asc" : "desc"))
              }
              aria-label={`Sort ${sortDirection === "desc" ? "ascending" : "descending"}`}
            >
              <ArrowUpDown size={15} />
            </button>
          </label>
        </div>
        <div className="holdings-live-head">
          <span>INSTRUMENT</span>
          <span>LAST PRICE</span>
          <span>CURRENT VALUE</span>
          <span>UNREALIZED P&amp;L</span>
          <span></span>
        </div>
        <div className="holdings-live-list">
          {sorted.map((holding) => (
            <HoldingRow
              key={holding.symbol}
              holding={holding}
              onTrade={onTrade}
            />
          ))}
        </div>
        <div className="holdings-live-footer">
          <span>
            <i className="tiny-pulse" /> Live simulated prices
          </span>
          <span>Select a position to open its Buy/Sell ticket</span>
        </div>
      </section>
      <p className="disclaimer page-disclaimer">
        P&amp;L is unrealized and excludes fees, taxes and slippage. Market data
        is simulated for demonstration purposes only.
      </p>
    </HoldingsPage>
  );
}
