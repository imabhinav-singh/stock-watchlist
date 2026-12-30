import { Button, Typography } from "antd";
import { useNavigate } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { ROUTE_PATHS } from "../../routes/paths";
import { TradeOrder } from "../../types";
import { formatPrice } from "../../utils";
import {
  ConfirmationDetails,
  ConfirmationIcon,
  ConfirmationPanel,
} from "./styles";
import { DialogActions, Eyebrow } from "../../components/styles";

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
        <Typography.Title level={3}>
          Order confirmation unavailable
        </Typography.Title>
        <Typography.Paragraph type="secondary">
          Open your order history to review completed orders.
        </Typography.Paragraph>
        <Button type="primary" onClick={() => navigate(ROUTE_PATHS.orders)}>
          View order history
        </Button>
      </ConfirmationPanel>
    );
  return (
    <ConfirmationPanel>
      <ConfirmationIcon>
        <CheckCircle2 size={30} />
      </ConfirmationIcon>
      <Eyebrow>ORDER EXECUTED</Eyebrow>
      <Typography.Title level={3}>
        {order.side === "BUY" ? "Buy" : "Sell"} order successful
      </Typography.Title>
      <Typography.Paragraph type="secondary">
        Your simulated order has been executed at the latest available LTP.
      </Typography.Paragraph>
      <ConfirmationDetails>
        <Typography.Text type="secondary">Order ID</Typography.Text>
        <Typography.Text strong>
          {order.id.slice(0, 8).toUpperCase()}
        </Typography.Text>
        <Typography.Text type="secondary">Instrument</Typography.Text>
        <Typography.Text strong>{order.symbol}</Typography.Text>
        <Typography.Text type="secondary">Quantity</Typography.Text>
        <Typography.Text strong>{order.quantity}</Typography.Text>
        <Typography.Text type="secondary">Execution price</Typography.Text>
        <Typography.Text strong>
          {formatPrice(order.pricePaise)}
        </Typography.Text>
        <Typography.Text type="secondary">Total value</Typography.Text>
        <Typography.Text strong>
          {formatPrice(order.totalPaise)}
        </Typography.Text>
        <Typography.Text type="secondary">Wallet balance</Typography.Text>
        <Typography.Text strong>{formatPrice(balancePaise)}</Typography.Text>
      </ConfirmationDetails>
      <DialogActions>
        <Button type="default" onClick={() => navigate(ROUTE_PATHS.orders)}>
          View order history
        </Button>
        <Button type="primary" onClick={() => navigate(ROUTE_PATHS.holdings)}>
          View holdings
        </Button>
      </DialogActions>
    </ConfirmationPanel>
  );
};

export default OrderConfirmation;
