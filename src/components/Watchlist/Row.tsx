import { memo } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, X } from "lucide-react";
import { STOCK_BY_SYMBOL } from "../../constants/stocks";
import { useMarketStore } from "../../store/marketStore";
import {
  calculateChange,
  calculateChangePercent,
  formatChange,
  formatPercent,
  formatPrice,
} from "../../utils";

interface Props {
  symbol: string;
  onSelect: (symbol: string) => void;
  onRemove: (symbol: string) => void;
}

function WatchlistRowComponent({ symbol, onSelect, onRemove }: Props) {
  const stock = STOCK_BY_SYMBOL[symbol];
  const quote = useMarketStore((state) => state.quotes[symbol]);
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: symbol });

  if (!stock || !quote) return null;

  const change = calculateChange(quote.lastPrice, quote.previousClose);
  const percent = calculateChangePercent(quote.lastPrice, quote.previousClose);
  const positive = change >= 0;

  return (
    <tr
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.45 : 1,
      }}
      className="stock-row"
      role="button"
      tabIndex={0}
      onClick={() => onSelect(symbol)}
      onKeyDown={(event) => {
        if (event.target !== event.currentTarget) return;
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect(symbol);
        }
      }}
      aria-label={`${symbol}, ${formatPrice(quote.lastPrice)}. Open trading ticket.`}
    >
      <td className="drag-cell">
        <button
          className="drag-handle"
          aria-label={`Reorder ${symbol}`}
          {...attributes}
          {...listeners}
          onClick={(event) => event.stopPropagation()}
        >
          <GripVertical size={17} />
        </button>
      </td>
      <td>
        <div className="stock-identity">
          <strong>{symbol}</strong>
          <span>{stock.name}</span>
        </div>
      </td>
      <td>
        <div className="quote-cell price-cell">
          <strong
            key={`${quote.sequence}-watch-price`}
            className={
              quote.direction === "flat" ? "" : `price-flash ${quote.direction}`
            }
          >
            {formatPrice(quote.lastPrice)}
          </strong>
          <span className="mobile-label">Last price</span>
        </div>
      </td>
      <td>
        <div
          className={`quote-cell movement ${positive ? "positive" : "negative"}`}
        >
          <strong
            key={`${quote.sequence}-watch-change`}
            className={
              quote.direction === "flat" ? "" : `price-flash ${quote.direction}`
            }
          >
            {formatChange(change)}
          </strong>
          <span
            key={`${quote.sequence}-watch-percent`}
            className={
              quote.direction === "flat" ? "" : `price-flash ${quote.direction}`
            }
          >
            {formatPercent(percent)}
          </span>
        </div>
      </td>
      <td>
        <button
          className="icon-button remove-button"
          aria-label={`Remove ${symbol}`}
          title={`Remove ${symbol}`}
          onClick={(event) => {
            event.stopPropagation();
            onRemove(symbol);
          }}
        >
          <X size={16} />
        </button>
      </td>
    </tr>
  );
}

export const WatchlistRow = memo(WatchlistRowComponent);
