import { memo } from "react";
import { Activity, ArrowDownRight, ArrowUpRight, Radio } from "lucide-react";
import { STOCKS, STOCK_BY_SYMBOL } from "../constants/stocks";
import { useMarketStore } from "../store/marketStore";
import {
  calculateChange,
  calculateChangePercent,
  formatChange,
  formatPercent,
  formatPrice,
} from "../utils";
import {
  FeedIndicator,
  MarketChangeColumn,
  MarketDataRow,
  MarketFooter,
  MarketInstrumentColumn,
  MarketNote,
  MarketPageHeading,
  MarketPageRoot,
  MarketPercent,
  MarketPercentColumn,
  MarketPrice,
  MarketPriceColumn,
  MarketPulse,
  MarketStatCard,
  MarketStats,
  MarketStatusColumn,
  MarketSymbol,
  MarketTable,
  MarketTableHeader,
  MarketTableScroll,
  MarketUpdated,
  PriceFlash,
  SymbolAvatar,
} from "../components/Market/StyledComponents";
import { Eyebrow, StatusDot } from "../components/styles";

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
    <MarketDataRow>
      <td>
        <MarketSymbol>
          <SymbolAvatar>{symbol.slice(0, 2)}</SymbolAvatar>
          <div>
            <strong>{symbol}</strong>
            <small>{stock.name}</small>
          </div>
        </MarketSymbol>
      </td>
      <td>
        {quote.direction === "flat" ? (
          <MarketPrice>{formatPrice(quote.lastPrice)}</MarketPrice>
        ) : (
          <PriceFlash
            key={`${quote.sequence}-price`}
            $direction={quote.direction}
            $positive={positive}
            data-direction={quote.direction}
          >
            {formatPrice(quote.lastPrice)}
          </PriceFlash>
        )}
      </td>
      <td>
        {quote.direction === "flat" ? (
          <MarketPrice $positive={positive}>{formatChange(change)}</MarketPrice>
        ) : (
          <PriceFlash
            key={`${quote.sequence}-change`}
            $direction={quote.direction}
            $positive={positive}
            data-direction={quote.direction}
          >
            {formatChange(change)}
          </PriceFlash>
        )}
      </td>
      <td>
        <MarketPercent
          key={`${quote.sequence}-percent`}
          $direction={quote.direction}
          $positive={positive}
          data-direction={quote.direction}
        >
          {positive ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
          {formatPercent(percent)}
        </MarketPercent>
      </td>
      <td>
        <MarketUpdated>
          <MarketPulse $direction={quote.direction} /> Live
        </MarketUpdated>
      </td>
    </MarketDataRow>
  );
});

const MarketOverview = () => {
  const feedRate = 60;
  return (
    <MarketPageRoot>
      <MarketPageHeading>
        <div>
          <Eyebrow>MARKET WATCH</Eyebrow>
          <h1>Live market</h1>
          <p>Follow simulated price movements across your tracked universe.</p>
        </div>
        <FeedIndicator>
          <StatusDot />
          <div>
            <strong>Feed running</strong>
            <small>{feedRate} ticks / second</small>
          </div>
          <Radio size={17} />
        </FeedIndicator>
      </MarketPageHeading>
      <MarketStats>
        <MarketStatCard>
          <span>
            <Activity size={15} /> Instruments
          </span>
          <strong>10</strong>
          <small>Full market universe</small>
        </MarketStatCard>
        <MarketStatCard>
          <span>
            <Radio size={15} /> Update cadence
          </span>
          <strong>
            {feedRate}
            <small> tps</small>
          </strong>
          <small>One quote per tick</small>
        </MarketStatCard>
        <MarketStatCard>
          <span>
            <ArrowUpRight size={15} /> Price precision
          </span>
          <strong>₹0.01</strong>
          <small>Integer paise internally</small>
        </MarketStatCard>
      </MarketStats>
      <MarketTableScroll>
        <MarketTable>
          <colgroup>
            <MarketInstrumentColumn />
            <MarketPriceColumn />
            <MarketChangeColumn />
            <MarketPercentColumn />
            <MarketStatusColumn />
          </colgroup>
          <thead>
            <MarketTableHeader>
              <th scope="col">INSTRUMENT</th>
              <th scope="col">LAST TRADED PRICE</th>
              <th scope="col">CHANGE</th>
              <th scope="col">CHANGE %</th>
              <th scope="col">STATUS</th>
            </MarketTableHeader>
          </thead>
          <tbody>
            {STOCKS.map((stock) => (
              <LivePriceRow key={stock.symbol} symbol={stock.symbol} />
            ))}
          </tbody>
          <tfoot>
            <MarketFooter>
              <td colSpan={5}>
                <div>
                  <span>
                    <StatusDot /> Streaming simulated quotes
                  </span>
                  <span>Prices are illustrative, not exchange data.</span>
                </div>
              </td>
            </MarketFooter>
          </tfoot>
        </MarketTable>
      </MarketTableScroll>
      <MarketNote>
        <strong>How the simulation works</strong>
        <p>
          The feed emits 60 ticks per second across the 10-stock universe. Each
          tick changes one symbol, in round-robin order, with a randomized
          movement between 0.01% and 0.08%. Only that symbol's quote subscriber
          receives a new quote object.
        </p>
      </MarketNote>
    </MarketPageRoot>
  );
};

export default MarketOverview;
