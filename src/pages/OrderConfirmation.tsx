import { useNavigate } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { PrimaryButton, SecondaryButton } from "../styles/controls";
import { ROUTE_PATHS } from "../routes/paths";
import { TradeOrder } from "../types";
import { formatPrice } from "../utils";

const OrderConfirmation = ({
  order,
  balancePaise,
}: {
  order: TradeOrder | null;
  balancePaise: number;
}) => {
  const navigate = useNavigate();
  if (!order)
    return (
      <section className="confirmation-panel">
        <h1>Order confirmation unavailable</h1>
        <p>Open your order history to review completed orders.</p>
        <PrimaryButton
          className="primary-button"
          onClick={() => navigate(ROUTE_PATHS.orders)}
        >
          View order history
        </PrimaryButton>
      </section>
    );
  return (
    <section className="confirmation-panel">
      <div className="confirmation-icon">
        <CheckCircle2 size={30} />
      </div>
      <div className="eyebrow">ORDER EXECUTED</div>
      <h1>{order.side === "BUY" ? "Buy" : "Sell"} order successful</h1>
      <p>Your simulated order has been executed at the latest available LTP.</p>
      <div className="confirmation-details">
        <span>Order ID</span>
        <strong>{order.id.slice(0, 8).toUpperCase()}</strong>
        <span>Instrument</span>
        <strong>{order.symbol}</strong>
        <span>Quantity</span>
        <strong>{order.quantity}</strong>
        <span>Execution price</span>
        <strong>{formatPrice(order.pricePaise)}</strong>
        <span>Total value</span>
        <strong>{formatPrice(order.totalPaise)}</strong>
        <span>Wallet balance</span>
        <strong>{formatPrice(balancePaise)}</strong>
      </div>
      <div className="dialog-actions">
        <SecondaryButton
          className="secondary-button"
          onClick={() => navigate(ROUTE_PATHS.orders)}
        >
          View order history
        </SecondaryButton>
        <PrimaryButton
          className="primary-button"
          onClick={() => navigate(ROUTE_PATHS.holdings)}
        >
          View holdings
        </PrimaryButton>
      </div>
    </section>
  );
};

export default OrderConfirmation;
