import { Typography } from "antd";
import { ClipboardList } from "lucide-react";
import { TradeOrder } from "../../types";
import { formatPrice } from "../../utils";
import {
  PortfolioColumnHeader,
  PortfolioDataRow,
  PortfolioPrimaryCell,
} from "./styles";
import { PortfolioBalance, PortfolioPanel } from "../../components/styles";
import {
  EmptyIcon,
  EmptyState,
  Eyebrow,
  PageHeading,
  PerformanceLabel,
} from "../../components/styles";

const OrdersPage = ({
  balancePaise,
  orders,
}: {
  balancePaise: number;
  orders: TradeOrder[];
}) => {
  return (
    <>
      <PageHeading>
        <div>
          <Eyebrow>ACCOUNT ACTIVITY</Eyebrow>
          <Typography.Title level={1}>Order history</Typography.Title>
          <Typography.Paragraph type="secondary">
            Your completed simulated buy and sell orders.
          </Typography.Paragraph>
        </div>
      </PageHeading>
      <PortfolioBalance>
        <Typography.Text type="secondary">
          Available wallet balance
        </Typography.Text>
        <Typography.Title level={4}>
          {formatPrice(balancePaise)}
        </Typography.Title>
      </PortfolioBalance>
      <PortfolioPanel>
        <PortfolioColumnHeader>
          <Typography.Text type="secondary">ORDER</Typography.Text>
          <Typography.Text type="secondary">QUANTITY</Typography.Text>
          <Typography.Text type="secondary">EXECUTION PRICE</Typography.Text>
          <Typography.Text type="secondary">ORDER VALUE</Typography.Text>
        </PortfolioColumnHeader>
        {orders.length ? (
          orders.map((order) => (
            <PortfolioDataRow key={order.id}>
              <PortfolioPrimaryCell>
                <Typography.Text strong>{order.symbol}</Typography.Text>
                <PerformanceLabel $positive={order.side === "BUY"}>
                  {order.side} ·{" "}
                  {new Date(order.createdAt).toLocaleString("en-IN")}
                </PerformanceLabel>
              </PortfolioPrimaryCell>
              <Typography.Text>{order.quantity}</Typography.Text>
              <Typography.Text>{formatPrice(order.pricePaise)}</Typography.Text>
              <Typography.Text strong>
                {formatPrice(order.totalPaise)}
              </Typography.Text>
            </PortfolioDataRow>
          ))
        ) : (
          <EmptyState>
            <EmptyIcon>
              <ClipboardList size={24} />
            </EmptyIcon>
            <Typography.Title level={5}>No orders yet</Typography.Title>
            <Typography.Paragraph type="secondary">
              Your completed orders will appear here, newest first.
            </Typography.Paragraph>
          </EmptyState>
        )}
      </PortfolioPanel>
    </>
  );
};

export default OrdersPage;
