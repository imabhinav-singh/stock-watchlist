import { useState } from "react";
import { Alert, Button, Form, Input, Modal, Select, Typography } from "antd";
import { STOCKS } from "../../constants/stocks";
import { useMarketStore } from "../../store/marketStore";
import { useAlertsStore } from "../../store/alertsStore";
import type { AlertDirection } from "../../types";
import { formatPrice, parseTargetPrice } from "../../utils";

type AlertFormValues = {
  symbol: string;
  direction: AlertDirection;
  target: string;
};

type AlertCreateFormProps = {
  isFormOpen: boolean;
  onFormClose: () => void;
};

const targetPriceError =
  "Enter a valid target price greater than ₹0, with up to 2 decimal places.";

const AlertCreateForm = ({ isFormOpen, onFormClose }: AlertCreateFormProps) => {
  const [form] = Form.useForm<AlertFormValues>();
  const [symbol, setSymbol] = useState(STOCKS[0].symbol);
  const [error, setError] = useState("");
  const addAlert = useAlertsStore((state) => state.addAlert);
  const quotes = useMarketStore((state) => state.quotes);

  const selectedQuote = quotes[symbol];

  const submit = ({ symbol, target, direction }: AlertFormValues) => {
    const targetPaise = parseTargetPrice(target);
    if (targetPaise === null) {
      setError(targetPriceError);
      return;
    }
    if (!addAlert(symbol, targetPaise, direction)) {
      setError(
        "Unable to create this alert. Check the stock and target price.",
      );
      return;
    }
    form.resetFields(["target"]);
    setError("");
    onFormClose();
  };

  return (
    <Modal
      title="Create an alert"
      open={isFormOpen}
      onCancel={onFormClose}
      destroyOnHidden
      footer={[
        <Button key="cancel" onClick={onFormClose}>
          Cancel
        </Button>,
        <Button
          key="submit"
          type="primary"
          htmlType="submit"
          form="price-alert-form"
        >
          Set alert
        </Button>,
      ]}
    >
      <>
        <Typography.Paragraph type="secondary">
          Choose a stock, crossing direction and target price.
        </Typography.Paragraph>
        <Form<AlertFormValues>
          form={form}
          id="price-alert-form"
          className="price-alert-form"
          layout="horizontal"
          labelAlign="start"
          labelCol={{ xs: { span: 24 }, sm: { span: 9 } }}
          wrapperCol={{ xs: { span: 24 }, sm: { span: 15 } }}
          initialValues={{ symbol: STOCKS[0].symbol, direction: "above" }}
          onFinish={submit}
          onValuesChange={(changedValues) => {
            if (changedValues.symbol) setSymbol(changedValues.symbol);
            setError("");
          }}
        >
          <Form.Item label="Stock" name="symbol" rules={[{ required: true }]}>
            <Select
              options={STOCKS.map((stock) => ({
                value: stock.symbol,
                label: `${stock.symbol} · ${stock.name}`,
              }))}
            />
          </Form.Item>
          <Form.Item
            label="Alert when price goes"
            name="direction"
            rules={[{ required: true }]}
          >
            <Select
              options={[
                { value: "above", label: "Above target" },
                { value: "below", label: "Below target" },
              ]}
            />
          </Form.Item>
          <Form.Item
            label="Target price (₹)"
            name="target"
            rules={[
              {
                validator: (_, value: string | undefined) =>
                  parseTargetPrice(value ?? "") !== null
                    ? Promise.resolve()
                    : Promise.reject(new Error(targetPriceError)),
              },
            ]}
          >
            <Input
              inputMode="decimal"
              placeholder="e.g. 2500.00"
              aria-invalid={Boolean(error)}
            />
          </Form.Item>
        </Form>
        <Typography.Paragraph type="secondary">
          Current {symbol} LTP:{" "}
          <Typography.Text strong>
            {formatPrice(selectedQuote?.lastPrice ?? 0)}
          </Typography.Text>
        </Typography.Paragraph>
        {error && <Alert type="error" showIcon message={error} />}
      </>
    </Modal>
  );
};

export default AlertCreateForm;
