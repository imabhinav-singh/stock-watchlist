import { memo } from "react";
import { Activity, ArrowDownRight, ArrowUpRight, Radio } from "lucide-react";
import { STOCKS, STOCK_BY_SYMBOL } from "../../constants/stocks";
import { useMarketStore } from "../../store/marketStore";
import {
  calculateChange,
  calculateChangePercent,
  formatChange,
  formatPercent,
  formatPrice,
} from "../../utils";
import { MarketPage } from "../../styles/MarketPage";

const LivePriceRow = memo(function LivePriceRow({
  symbol,
}: {
  symbol: string;
}) {
  const quote = useMarketStore((state) => state.quotes[symbol]);
  const stock = STOCK_BY_SYMBOL[symbol];
  if (!quote || !stock) return null;

  const change = calculateChange(quote.lastPrice, quote.previousClose);
  const percent = calculateChangePercent(quote.lastPrice, quote.previousClose);
  const positive = change >= 0;

  return (
    <div className="market-row">
      <div className="market-symbol">
        <span className="symbol-avatar">{symbol.slice(0, 2)}</span>
        <div>
          <strong>{symbol}</strong>
          <small>{stock.name}</small>
        </div>
      </div>
      <div className="market-ltp">
        <strong
          key={`${quote.sequence}-price`}
          className={
            quote.direction === "flat" ? "" : `price-flash ${quote.direction}`
          }
        >
          {formatPrice(quote.lastPrice)}
        </strong>
      </div>
      <div className={`market-change ${positive ? "positive" : "negative"}`}>
        <strong
          key={`${quote.sequence}-change`}
          className={
            quote.direction === "flat" ? "" : `price-flash ${quote.direction}`
          }
        >
          {formatChange(change)}
        </strong>
      </div>
      <div className={`market-percent ${positive ? "positive" : "negative"}`}>
        <span
          key={`${quote.sequence}-percent`}
          className={
            quote.direction === "flat" ? "" : `price-flash ${quote.direction}`
          }
        >
          {positive ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
          {formatPercent(percent)}
        </span>
      </div>
      <div className="market-updated">
        <span className={`tiny-pulse ${quote.direction}`} /> Live
      </div>
    </div>
  );
});

export function MarketOverview() {
  const feedRate = 60;
  return (
    <MarketPage className="market-overview">
      <div className="market-page-heading">
        <div>
          <div className="eyebrow">MARKET WATCH</div>
          <h1>Live market</h1>
          <p>Follow simulated price movements across your tracked universe.</p>
        </div>
        <div className="feed-indicator">
          <span className="status-dot" />
          <div>
            <strong>Feed running</strong>
            <small>{feedRate} ticks / second</small>
          </div>
          <Radio size={17} />
        </div>
      </div>
      <div className="market-stats">
        <div>
          <span>
            <Activity size={15} /> Instruments
          </span>
          <strong>10</strong>
          <small>Full market universe</small>
        </div>
        <div>
          <span>
            <Radio size={15} /> Update cadence
          </span>
          <strong>
            {feedRate}
            <small> tps</small>
          </strong>
          <small>One quote per tick</small>
        </div>
        <div>
          <span>
            <ArrowUpRight size={15} /> Price precision
          </span>
          <strong>₹0.01</strong>
          <small>Integer paise internally</small>
        </div>
      </div>
      <div className="market-table">
        <div className="market-table-heading">
          <span>INSTRUMENT</span>
          <span>LAST TRADED PRICE</span>
          <span>CHANGE</span>
          <span>CHANGE %</span>
          <span>STATUS</span>
        </div>
        {STOCKS.map((stock) => (
          <LivePriceRow key={stock.symbol} symbol={stock.symbol} />
        ))}
        <div className="market-table-footer">
          <span>
            <span className="status-dot" /> Streaming simulated quotes
          </span>
          <span>Prices are illustrative, not exchange data.</span>
        </div>
      </div>
      <div className="market-note">
        <strong>How the simulation works</strong>
        <p>
          The feed emits 60 ticks per second across the 10-stock universe. Each
          tick changes one symbol, in round-robin order, with a randomized
          movement between 0.01% and 0.08%. Only that symbol's quote subscriber
          receives a new quote object.
        </p>
      </div>
    </MarketPage>
  );
}
