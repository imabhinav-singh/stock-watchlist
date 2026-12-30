import { useRef, useState } from "react";
import { Alert, Button, InputNumber, Modal, Typography } from "antd";
import { ArrowDownLeft, ArrowUpRight, X } from "lucide-react";
import { STOCK_BY_SYMBOL } from "../../constants/stocks";
import { useMarketStore } from "../../store/marketStore";
import { usePortfolioStore } from "../../store/portfolioStore";
import type { TicketSide, TradeOrder } from "../../types";
import { formatPrice } from "../../utils";
import {
  TicketAccountRow,
  TicketDisclaimer,
  TicketHeading,
  TicketPrice,
  TicketQuantityField,
  TicketSideSwitch,
  TicketTotal,
} from "./styles";
import { Eyebrow } from "../styles";

interface Props {
  symbol: string | null;
  onClose: () => void;
  onSuccess: (order: TradeOrder) => void;
}

const TradingTicket = ({ symbol, onClose, onSuccess }: Props) => {
  const [side, setSide] = useState<TicketSide>("BUY");
  const [quantity, setQuantity] = useState("1");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const submitLock = useRef(false);
  const quote = useMarketStore((state) => state.quotes[symbol || ""]);
  const balancePaise = usePortfolioStore((state) => state.balancePaise);
  const holdingQty = usePortfolioStore(
    (state) => state.holdings[symbol || ""]?.quantity ?? 0,
  );
  const placeOrder = usePortfolioStore((state) => state.placeOrder);
  const stock = STOCK_BY_SYMBOL[symbol || ""];
  const parsedQty = quantity.trim() === "" ? NaN : Number(quantity);
  const validQty = Number.isSafeInteger(parsedQty) && parsedQty > 0;
  const estimatedTotal = validQty && quote ? parsedQty * quote.lastPrice : 0;

  function submit() {
    if (submitLock.current) return;
    submitLock.current = true;
    setSubmitting(true);
    setError("");
    const latestQuote = useMarketStore.getState().quotes[symbol || ""];
    const result = placeOrder(
      symbol || "",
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
    <Modal
      open={!!symbol}
      onCancel={onClose}
      footer={null}
      closable={false}
      centered
      width={420}
      getContainer={false}
      title={
        <TicketHeading>
          <div>
            <Eyebrow>ORDER TICKET · SIMULATED</Eyebrow>
            <Typography.Title level={4}>Trade {symbol}</Typography.Title>
            <Typography.Text type="secondary">{stock.name}</Typography.Text>
          </div>
          <Button
            type="default"
            icon={<X />}
            onClick={onClose}
            aria-label="Close ticket"
            title="Close ticket"
          />
        </TicketHeading>
      }
    >
      <TicketSideSwitch>
        <Button
          type="primary"
          ghost={side !== "BUY"}
          onClick={() => {
            setSide("BUY");
            setError("");
          }}
        >
          <ArrowUpRight size={17} /> Buy
        </Button>
        <Button
          type="primary"
          danger={side === "SELL"}
          ghost={side !== "SELL"}
          onClick={() => {
            setSide("SELL");
            setError("");
          }}
        >
          <ArrowDownLeft size={17} /> Sell
        </Button>
      </TicketSideSwitch>
      <TicketPrice>
        <Typography.Text type="secondary">Live last traded price</Typography.Text>
        <Typography.Title level={4}>{formatPrice(quote.lastPrice)}</Typography.Title>
      </TicketPrice>
      <TicketQuantityField>
        <Typography.Text strong>Quantity (whole shares)</Typography.Text>
        <InputNumber
          aria-label="Quantity (whole shares)"
          min={1}
          step={1}
          precision={0}
          style={{ width: "100%" }}
          value={quantity === "" ? null : Number(quantity)}
          aria-invalid={Boolean(error)}
          onChange={(value) => {
            setQuantity(value === null ? "" : String(value));
            setError("");
          }}
        />
      </TicketQuantityField>
      <TicketAccountRow>
        <Typography.Text type="secondary">Available balance</Typography.Text>
        <Typography.Text strong>{formatPrice(balancePaise)}</Typography.Text>
      </TicketAccountRow>
      <TicketAccountRow>
        <Typography.Text type="secondary">Shares held</Typography.Text>
        <Typography.Text strong>{holdingQty}</Typography.Text>
      </TicketAccountRow>
      <TicketTotal>
        <Typography.Text type="secondary">Estimated order value</Typography.Text>
        <Typography.Text strong>{formatPrice(estimatedTotal)}</Typography.Text>
      </TicketTotal>
      {side === "BUY" && validQty && estimatedTotal > balancePaise && (
        <Alert
          type="error"
          showIcon
          message="Insufficient balance. This order exceeds your available balance."
        />
      )}
      {side === "SELL" && validQty && parsedQty > holdingQty && (
        <Alert type="error" showIcon message={`You only hold ${holdingQty} ${symbol} shares.`} />
      )}
      {error && <Alert type="error" showIcon message={error} />}
      {!validQty && quantity !== "" && (
        <Alert type="error" showIcon message="Enter a whole-number quantity greater than zero." />
      )}
      <TicketDisclaimer type="secondary">
        The final order value uses the latest LTP at the instant you submit.
      </TicketDisclaimer>
      <Button
        type="primary"
        danger={side === "SELL"}
        block
        loading={submitting}
        disabled={
          !validQty ||
          submitting ||
          (side === "BUY" && estimatedTotal > balancePaise) ||
          (side === "SELL" && parsedQty > holdingQty)
        }
        onClick={submit}
      >
        {`Place ${side.toLowerCase()} order`}
      </Button>
    </Modal>
  );
};

export default TradingTicket;
