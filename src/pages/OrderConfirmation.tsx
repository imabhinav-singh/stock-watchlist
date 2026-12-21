import { useNavigate } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { PrimaryButton, SecondaryButton } from "../styles/controls";
import { ROUTE_PATHS } from "../routes/paths";
import { TradeOrder } from "../types";
import { formatPrice } from "../utils";
import {
  ConfirmationDetails,
  ConfirmationIcon,
  ConfirmationPanel,
} from "../components/Portfolio/styles";
import { DialogActions } from "../components/Dialogs/styles";
import { Eyebrow } from "../components/styles";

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
      <ConfirmationPanel>
        <h1>Order confirmation unavailable</h1>
        <p>Open your order history to review completed orders.</p>
        <PrimaryButton onClick={() => navigate(ROUTE_PATHS.orders)}>
          View order history
        </PrimaryButton>
      </ConfirmationPanel>
    );
  return (
    <ConfirmationPanel>
      <ConfirmationIcon>
        <CheckCircle2 size={30} />
      </ConfirmationIcon>
      <Eyebrow>ORDER EXECUTED</Eyebrow>
      <h1>{order.side === "BUY" ? "Buy" : "Sell"} order successful</h1>
      <p>Your simulated order has been executed at the latest available LTP.</p>
      <ConfirmationDetails>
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
      </ConfirmationDetails>
      <DialogActions>
        <SecondaryButton onClick={() => navigate(ROUTE_PATHS.orders)}>
          View order history
        </SecondaryButton>
        <PrimaryButton onClick={() => navigate(ROUTE_PATHS.holdings)}>
          View holdings
        </PrimaryButton>
      </DialogActions>
    </ConfirmationPanel>
  );
};

export default OrderConfirmation;
