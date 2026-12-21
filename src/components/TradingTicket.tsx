import { useState } from "react";
import { ArrowDownLeft, ArrowUpRight, X } from "lucide-react";
import { STOCK_BY_SYMBOL } from "../constants/stocks";
import { useMarketStore } from "../store/marketStore";
import type { TicketSide } from "../types";
import { formatPrice } from "../utils";

interface Props {
  symbol: string;
  onClose: () => void;
}

export function TradingTicket({ symbol, onClose }: Props) {
  const [side, setSide] = useState<TicketSide>("BUY");
  const [quantity, setQuantity] = useState("1");
  const quote = useMarketStore((state) => state.quotes[symbol]);
  const stock = STOCK_BY_SYMBOL[symbol];
  const qty = Math.max(0, Number(quantity) || 0);
  const total = quote.lastPrice * qty;

  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="dialog ticket-dialog" role="dialog" aria-modal="true" aria-labelledby="ticket-title">
        <div className="dialog-heading">
          <div>
            <span className="eyebrow">ORDER TICKET · SIMULATED</span>
            <h2 id="ticket-title">Trade {symbol}</h2>
            <p>{stock.name}</p>
          </div>
          <button className="icon-button" onClick={onClose} aria-label="Close ticket"><X /></button>
        </div>
        <div className="side-switch">
          <button className={side === "BUY" ? "buy active" : "buy"} onClick={() => setSide("BUY")}><ArrowUpRight size={17} /> Buy</button>
          <button className={side === "SELL" ? "sell active" : "sell"} onClick={() => setSide("SELL")}><ArrowDownLeft size={17} /> Sell</button>
        </div>
        <div className="ticket-price">
          <span>Last traded price</span>
          <strong>{formatPrice(quote.lastPrice)}</strong>
        </div>
        <label className="field-label" htmlFor="quantity">Quantity</label>
        <input id="quantity" className="quantity-input" type="number" min="1" step="1" value={quantity} onChange={(e) => setQuantity(e.target.value)} />
        <div className="order-total"><span>Estimated order value</span><strong>{formatPrice(total)}</strong></div>
        <p className="disclaimer">Demo only. No order is sent to an exchange and no money is involved.</p>
        <button className={`submit-order ${side.toLowerCase()}`} disabled={!Number.isInteger(qty) || qty < 1} onClick={onClose}>
          Review {side.toLowerCase()} order
        </button>
      </section>
    </div>
  );
}
