import { ClipboardList } from "lucide-react";
import { TradeOrder } from "../types";
import { formatPrice } from "../utils";

const OrdersPage = ({
  balancePaise,
  orders,
}: {
  balancePaise: number;
  orders: TradeOrder[];
}) => {
  return (
    <>
      <div className="page-heading">
        <div>
          <div className="eyebrow">ACCOUNT ACTIVITY</div>
          <h1>Order history</h1>
          <p>Your completed simulated buy and sell orders.</p>
        </div>
      </div>
      <div className="portfolio-balance">
        <span>Available wallet balance</span>
        <strong>{formatPrice(balancePaise)}</strong>
      </div>
      <section className="portfolio-panel">
        <div className="portfolio-table-head order-history-head">
          <span>ORDER</span>
          <span>QUANTITY</span>
          <span>EXECUTION PRICE</span>
          <span>ORDER VALUE</span>
        </div>
        {orders.length ? (
          orders.map((order) => (
            <div className="portfolio-row order-history-row" key={order.id}>
              <div>
                <strong>{order.symbol}</strong>
                <small
                  className={order.side === "BUY" ? "positive" : "negative"}
                >
                  {order.side} ·{" "}
                  {new Date(order.createdAt).toLocaleString("en-IN")}
                </small>
              </div>
              <span>{order.quantity}</span>
              <span>{formatPrice(order.pricePaise)}</span>
              <strong>{formatPrice(order.totalPaise)}</strong>
            </div>
          ))
        ) : (
          <div className="empty-state">
            <div className="empty-icon">
              <ClipboardList size={24} />
            </div>
            <h3>No orders yet</h3>
            <p>Your completed orders will appear here, newest first.</p>
          </div>
        )}
      </section>
    </>
  );
};

export default OrdersPage;
