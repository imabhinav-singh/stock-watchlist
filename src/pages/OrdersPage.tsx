import { ClipboardList } from "lucide-react";
import { TradeOrder } from "../types";
import { formatPrice } from "../utils";
import {
  PortfolioBalance,
  PortfolioColumnHeader,
  PortfolioDataRow,
  PortfolioPanel,
  PortfolioPrimaryCell,
} from "../components/Portfolio/styles";
import {
  EmptyIcon,
  EmptyState,
  Eyebrow,
  PageHeading,
  PerformanceLabel,
} from "../components/styles";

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
          <h1>Order history</h1>
          <p>Your completed simulated buy and sell orders.</p>
        </div>
      </PageHeading>
      <PortfolioBalance>
        <span>Available wallet balance</span>
        <strong>{formatPrice(balancePaise)}</strong>
      </PortfolioBalance>
      <PortfolioPanel>
        <PortfolioColumnHeader>
          <span>ORDER</span>
          <span>QUANTITY</span>
          <span>EXECUTION PRICE</span>
          <span>ORDER VALUE</span>
        </PortfolioColumnHeader>
        {orders.length ? (
          orders.map((order) => (
            <PortfolioDataRow key={order.id}>
              <PortfolioPrimaryCell>
                <strong>{order.symbol}</strong>
                <PerformanceLabel $positive={order.side === "BUY"}>
                  {order.side} ·{" "}
                  {new Date(order.createdAt).toLocaleString("en-IN")}
                </PerformanceLabel>
              </PortfolioPrimaryCell>
              <span>{order.quantity}</span>
              <span>{formatPrice(order.pricePaise)}</span>
              <strong>{formatPrice(order.totalPaise)}</strong>
            </PortfolioDataRow>
          ))
        ) : (
          <EmptyState>
            <EmptyIcon>
              <ClipboardList size={24} />
            </EmptyIcon>
            <h3>No orders yet</h3>
            <p>Your completed orders will appear here, newest first.</p>
          </EmptyState>
        )}
      </PortfolioPanel>
    </>
  );
};

export default OrdersPage;
