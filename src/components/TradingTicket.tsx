import { useRef, useState } from "react";
import { ArrowDownLeft, ArrowUpRight, X } from "lucide-react";
import { STOCK_BY_SYMBOL } from "../constants/stocks";
import { useMarketStore } from "../store/marketStore";
import { usePortfolioStore } from "../store/portfolioStore";
import type { TicketSide, TradeOrder } from "../types";
import { formatPrice } from "../utils";
import { IconButton } from "../styles/controls";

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
    <div
      className="modal-backdrop"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <section
        className="dialog ticket-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ticket-title"
      >
        <div className="dialog-heading">
          <div>
            <span className="eyebrow">ORDER TICKET · SIMULATED</span>
            <h2 id="ticket-title">Trade {symbol}</h2>
            <p>{stock.name}</p>
          </div>
          <IconButton
            className="icon-button"
            onClick={onClose}
            aria-label="Close ticket"
          >
            <X />
          </IconButton>
        </div>
        <div className="side-switch">
          <button
            type="button"
            className={side === "BUY" ? "buy active" : "buy"}
            onClick={() => {
              setSide("BUY");
              setError("");
            }}
          >
            <ArrowUpRight size={17} /> Buy
          </button>
          <button
            type="button"
            className={side === "SELL" ? "sell active" : "sell"}
            onClick={() => {
              setSide("SELL");
              setError("");
            }}
          >
            <ArrowDownLeft size={17} /> Sell
          </button>
        </div>
        <div className="ticket-price">
          <span>Live last traded price</span>
          <strong>{formatPrice(quote.lastPrice)}</strong>
        </div>
        <label className="field-label" htmlFor="quantity">
          Quantity (whole shares)
        </label>
        <input
          id="quantity"
          className="quantity-input"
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
        <div className="ticket-account-row">
          <span>Available balance</span>
          <strong>{formatPrice(balancePaise)}</strong>
        </div>
        <div className="ticket-account-row">
          <span>Shares held</span>
          <strong>{holdingQty}</strong>
        </div>
        <div className="order-total">
          <span>Estimated order value</span>
          <strong>{formatPrice(estimatedTotal)}</strong>
        </div>
        {side === "BUY" && validQty && estimatedTotal > balancePaise && (
          <p className="inline-error" role="alert">
            Insufficient balance. This order exceeds your available balance.
          </p>
        )}
        {side === "SELL" && validQty && parsedQty > holdingQty && (
          <p className="inline-error" role="alert">
            You only hold {holdingQty} {symbol} shares.
          </p>
        )}
        {error && (
          <p className="inline-error" role="alert">
            {error}
          </p>
        )}
        {!validQty && quantity !== "" && (
          <p className="inline-error" role="alert">
            Enter a whole-number quantity greater than zero.
          </p>
        )}
        <p className="disclaimer">
          The final order value uses the latest LTP at the instant you submit.
        </p>
        <button
          type="button"
          className={`submit-order ${side.toLowerCase()}`}
          disabled={
            !validQty ||
            submitting ||
            (side === "BUY" && estimatedTotal > balancePaise) ||
            (side === "SELL" && parsedQty > holdingQty)
          }
          onClick={submit}
        >
          {submitting ? "Placing order…" : `Place ${side.toLowerCase()} order`}
        </button>
      </section>
    </div>
  );
}
