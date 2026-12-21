import { useRef, useState } from "react";
import { ArrowDownLeft, ArrowUpRight, X } from "lucide-react";
import { STOCK_BY_SYMBOL } from "../../constants/stocks";
import { useMarketStore } from "../../store/marketStore";
import { usePortfolioStore } from "../../store/portfolioStore";
import type { TicketSide, TradeOrder } from "../../types";
import { formatPrice } from "../../utils";
import { IconButton } from "../../styles/controls";
import {
  SubmitOrderButton,
  TicketAccountRow,
  TicketBackdrop,
  TicketDialog,
  TicketDisclaimer,
  TicketError,
  TicketHeading,
  TicketLabel,
  TicketPrice,
  TicketQuantityInput,
  TicketSideButton,
  TicketSideSwitch,
  TicketTotal,
} from "./styles";
import { Eyebrow } from "../styles";

interface Props {
  symbol: string;
  onClose: () => void;
  onSuccess: (order: TradeOrder) => void;
}

export function TradingTicket({ symbol, onClose, onSuccess }: Props) {
  const [side, setSide] = useState<TicketSide>("BUY");
  const [quantity, setQuantity] = useState("1");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const submitLock = useRef(false);
  const quote = useMarketStore((state) => state.quotes[symbol]);
  const balancePaise = usePortfolioStore((state) => state.balancePaise);
  const holdingQty = usePortfolioStore(
    (state) => state.holdings[symbol]?.quantity ?? 0,
  );
  const placeOrder = usePortfolioStore((state) => state.placeOrder);
  const stock = STOCK_BY_SYMBOL[symbol];
  const parsedQty = quantity.trim() === "" ? NaN : Number(quantity);
  const validQty = Number.isSafeInteger(parsedQty) && parsedQty > 0;
  const estimatedTotal = validQty && quote ? parsedQty * quote.lastPrice : 0;

  function submit() {
    if (submitLock.current) return;
    submitLock.current = true;
    setSubmitting(true);
    setError("");
    const latestQuote = useMarketStore.getState().quotes[symbol];
    const result = placeOrder(
      symbol,
      side,
      parsedQty,
      latestQuote?.lastPrice ?? 0,
    );
    if (!result.ok) {
      setError(result.error);
      submitLock.current = false;
      setSubmitting(false);
      return;
    }
    onSuccess(result.order);
  }

  if (!stock || !quote) return null;
  return (
    <TicketBackdrop
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <TicketDialog
        role="dialog"
        aria-modal="true"
        aria-labelledby="ticket-title"
      >
        <TicketHeading>
          <div>
            <Eyebrow>ORDER TICKET · SIMULATED</Eyebrow>
            <h2 id="ticket-title">Trade {symbol}</h2>
            <p>{stock.name}</p>
          </div>
          <IconButton onClick={onClose} aria-label="Close ticket">
            <X />
          </IconButton>
        </TicketHeading>
        <TicketSideSwitch>
          <TicketSideButton
            type="button"
            $side="BUY"
            $active={side === "BUY"}
            onClick={() => {
              setSide("BUY");
              setError("");
            }}
          >
            <ArrowUpRight size={17} /> Buy
          </TicketSideButton>
          <TicketSideButton
            type="button"
            $side="SELL"
            $active={side === "SELL"}
            onClick={() => {
              setSide("SELL");
              setError("");
            }}
          >
            <ArrowDownLeft size={17} /> Sell
          </TicketSideButton>
        </TicketSideSwitch>
        <TicketPrice>
          <span>Live last traded price</span>
          <strong>{formatPrice(quote.lastPrice)}</strong>
        </TicketPrice>
        <TicketLabel htmlFor="quantity">Quantity (whole shares)</TicketLabel>
        <TicketQuantityInput
          id="quantity"
          type="number"
          min="1"
          step="1"
          inputMode="numeric"
          value={quantity}
          aria-invalid={Boolean(error)}
          onChange={(event) => {
            setQuantity(event.target.value);
            setError("");
          }}
        />
        <TicketAccountRow>
          <span>Available balance</span>
          <strong>{formatPrice(balancePaise)}</strong>
        </TicketAccountRow>
        <TicketAccountRow>
          <span>Shares held</span>
          <strong>{holdingQty}</strong>
        </TicketAccountRow>
        <TicketTotal>
          <span>Estimated order value</span>
          <strong>{formatPrice(estimatedTotal)}</strong>
        </TicketTotal>
        {side === "BUY" && validQty && estimatedTotal > balancePaise && (
          <TicketError role="alert">
            Insufficient balance. This order exceeds your available balance.
          </TicketError>
        )}
        {side === "SELL" && validQty && parsedQty > holdingQty && (
          <TicketError role="alert">
            You only hold {holdingQty} {symbol} shares.
          </TicketError>
        )}
        {error && <TicketError role="alert">{error}</TicketError>}
        {!validQty && quantity !== "" && (
          <TicketError role="alert">
            Enter a whole-number quantity greater than zero.
          </TicketError>
        )}
        <TicketDisclaimer>
          The final order value uses the latest LTP at the instant you submit.
        </TicketDisclaimer>
        <SubmitOrderButton
          type="button"
          $side={side}
          disabled={
            !validQty ||
            submitting ||
            (side === "BUY" && estimatedTotal > balancePaise) ||
            (side === "SELL" && parsedQty > holdingQty)
          }
          onClick={submit}
        >
          {submitting ? "Placing order…" : `Place ${side.toLowerCase()} order`}
        </SubmitOrderButton>
      </TicketDialog>
    </TicketBackdrop>
  );
}
