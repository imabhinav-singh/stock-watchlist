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
import {
  StyledDragHandle,
  StyledInstrumentIdentity,
  StyledListRow,
  StyledMobileLabel,
  StyledMovement,
  StyledPriceFlash,
  StyledQuoteCell,
  StyledRemoveButton,
} from "./styles";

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
    <StyledListRow
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.45 : 1,
      }}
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
      <td>
        <StyledDragHandle
          aria-label={`Reorder ${symbol}`}
          {...attributes}
          {...listeners}
          onClick={(event) => event.stopPropagation()}
        >
          <GripVertical size={17} />
        </StyledDragHandle>
      </td>
      <td>
        <StyledInstrumentIdentity>
          <strong>{symbol}</strong>
          <span>{stock.name}</span>
        </StyledInstrumentIdentity>
      </td>
      <td>
        <StyledQuoteCell>
          <StyledPriceFlash
            key={`${quote.sequence}-watch-price`}
            $direction={quote.direction}
          >
            {formatPrice(quote.lastPrice)}
          </StyledPriceFlash>
          <StyledMobileLabel>Last price</StyledMobileLabel>
        </StyledQuoteCell>
      </td>
      <td>
        <StyledMovement $positive={positive}>
          <StyledPriceFlash
            key={`${quote.sequence}-watch-change`}
            $direction={quote.direction}
          >
            {formatChange(change)}
          </StyledPriceFlash>
          <StyledPriceFlash
            key={`${quote.sequence}-watch-percent`}
            as="span"
            $direction={quote.direction}
          >
            {formatPercent(percent)}
          </StyledPriceFlash>
        </StyledMovement>
      </td>
      <td>
        <StyledRemoveButton
          aria-label={`Remove ${symbol}`}
          title={`Remove ${symbol}`}
          onClick={(event) => {
            event.stopPropagation();
            onRemove(symbol);
          }}
        >
          <X size={16} />
        </StyledRemoveButton>
      </td>
    </StyledListRow>
  );
}

export const WatchlistRow = memo(WatchlistRowComponent);
