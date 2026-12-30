import { memo } from "react";
import { Avatar, Typography } from "antd";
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
          <Avatar>{symbol.slice(0, 2)}</Avatar>
          <div>
            <Typography.Text strong>{symbol}</Typography.Text>
            <Typography.Text type="secondary">{stock.name}</Typography.Text>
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
          <Typography.Title level={1}>Live market</Typography.Title>
          <Typography.Paragraph type="secondary">
            Follow simulated price movements across your tracked universe.
          </Typography.Paragraph>
        </div>
        <FeedIndicator>
          <StatusDot />
          <div>
            <Typography.Text strong>Feed running</Typography.Text>
            <Typography.Text type="secondary">{feedRate} ticks / second</Typography.Text>
          </div>
          <Radio size={17} />
        </FeedIndicator>
      </MarketPageHeading>
      <MarketStats>
        <MarketStatCard>
          <Typography.Text type="secondary">
            <Activity size={15} /> Instruments
          </Typography.Text>
          <Typography.Title level={4}>10</Typography.Title>
          <Typography.Text type="secondary">Full market universe</Typography.Text>
        </MarketStatCard>
        <MarketStatCard>
          <Typography.Text type="secondary">
            <Radio size={15} /> Update cadence
          </Typography.Text>
          <Typography.Title level={4}>
            {feedRate}
            <Typography.Text type="secondary"> tps</Typography.Text>
          </Typography.Title>
          <Typography.Text type="secondary">One quote per tick</Typography.Text>
        </MarketStatCard>
        <MarketStatCard>
          <Typography.Text type="secondary">
            <ArrowUpRight size={15} /> Price precision
          </Typography.Text>
          <Typography.Title level={4}>₹0.01</Typography.Title>
          <Typography.Text type="secondary">Integer paise internally</Typography.Text>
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
                  <Typography.Text type="secondary">
                    <StatusDot /> Streaming simulated quotes
                  </Typography.Text>
                  <Typography.Text type="secondary">Prices are illustrative, not exchange data.</Typography.Text>
                </div>
              </td>
            </MarketFooter>
          </tfoot>
        </MarketTable>
      </MarketTableScroll>
      <MarketNote>
        <Typography.Text strong>How the simulation works</Typography.Text>
        <Typography.Paragraph type="secondary">
          The feed emits 60 ticks per second across the 10-stock universe. Each
          tick changes one symbol, in round-robin order, with a randomized
          movement between 0.01% and 0.08%. Only that symbol's quote subscriber
          receives a new quote object.
        </Typography.Paragraph>
      </MarketNote>
    </MarketPageRoot>
  );
};

export default MarketOverview;
