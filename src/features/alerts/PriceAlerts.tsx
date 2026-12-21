import { useCallback, useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import { BellRing, Plus, Trash2, CheckCircle2, Clock3 } from "lucide-react";
import { STOCKS } from "../../constants/stocks";
import { useMarketStore } from "../../store/marketStore";
import { useAlertsStore } from "../../store/alertsStore";
import type { AlertDirection } from "../../types";
import { formatPrice } from "../../utils";
import { AlertsPage, AlertToasts } from "../../styles/AlertsPage";
import { PrimaryButton } from "../../styles/controls";

function parseTargetPrice(value: string): number | null {
  const trimmed = value.trim();
  if (!/^\d+(?:\.\d{1,2})?$/.test(trimmed)) return null;
  const paise = Math.round(Number(trimmed) * 100);
  return Number.isSafeInteger(paise) && paise > 0 ? paise : null;
}

export function PriceAlerts() {
  const alerts = useAlertsStore((state) => state.alerts);
  const addAlert = useAlertsStore((state) => state.addAlert);
  const deleteAlert = useAlertsStore((state) => state.deleteAlert);
  const quotes = useMarketStore((state) => state.quotes);
  const [symbol, setSymbol] = useState(STOCKS[0].symbol);
  const [direction, setDirection] = useState<AlertDirection>("above");
  const [target, setTarget] = useState("");
  const [error, setError] = useState("");

  const activeAlerts = useMemo(
    () => alerts.filter((alert) => alert.status === "active"),
    [alerts],
  );
  const triggeredAlerts = useMemo(
    () => alerts.filter((alert) => alert.status === "triggered"),
    [alerts],
  );
  const selectedQuote = quotes[symbol];

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const targetPaise = parseTargetPrice(target);
    if (targetPaise === null) {
      setError(
        "Enter a valid target price greater than ₹0, with up to 2 decimal places.",
      );
      return;
    }
    if (!addAlert(symbol, targetPaise, direction)) {
      setError(
        "Unable to create this alert. Check the stock and target price.",
      );
      return;
    }
    setTarget("");
    setError("");
  }

  return (
    <AlertsPage>
      <div className="page-heading price-alert-heading">
        <div>
          <div className="eyebrow">MARKET MONITORING</div>
          <h1>Price alerts</h1>
          <p>Get notified when a stock crosses your target price.</p>
        </div>
        <div className="alerts-count">
          <BellRing size={16} />
          <span>{activeAlerts.length} active</span>
        </div>
      </div>

      <section className="alert-create-panel">
        <div className="alert-section-title">
          <div className="alert-icon">
            <Plus size={17} />
          </div>
          <div>
            <strong>Create an alert</strong>
            <small>Choose a stock, crossing direction and target price.</small>
          </div>
        </div>
        <form className="alert-form" onSubmit={submit} noValidate>
          <label>
            Stock
            <select
              value={symbol}
              onChange={(event) => setSymbol(event.target.value)}
            >
              {STOCKS.map((stock) => (
                <option key={stock.symbol} value={stock.symbol}>
                  {stock.symbol} · {stock.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Alert when price goes
            <select
              value={direction}
              onChange={(event) =>
                setDirection(event.target.value as AlertDirection)
              }
            >
              <option value="above">Above target</option>
              <option value="below">Below target</option>
            </select>
          </label>
          <label>
            Target price (₹)
            <input
              type="number"
              min="0.01"
              step="0.01"
              inputMode="decimal"
              placeholder="e.g. 2500.00"
              value={target}
              onChange={(event) => {
                setTarget(event.target.value);
                setError("");
              }}
              aria-invalid={Boolean(error)}
            />
          </label>
          <PrimaryButton type="submit" className="primary-button">
            <Plus size={15} /> Set alert
          </PrimaryButton>
        </form>
        <div className="alert-current-price">
          Current {symbol} LTP:{" "}
          <strong>{formatPrice(selectedQuote?.lastPrice ?? 0)}</strong>
        </div>
        {error && (
          <p className="inline-error" role="alert">
            {error}
          </p>
        )}
      </section>

      <section className="alert-list-section">
        <div className="alert-list-heading">
          <div>
            <h2>Active alerts</h2>
            <span>{activeAlerts.length}</span>
          </div>
          <small>Waiting for a price crossing</small>
        </div>
        <div className="alert-list-panel">
          {activeAlerts.length ? (
            activeAlerts.map((alert) => (
              <div className="price-alert-row" key={alert.id}>
                <div className="alert-stock-mark">
                  {alert.symbol.slice(0, 2)}
                </div>
                <div className="alert-row-main">
                  <strong>{alert.symbol}</strong>
                  <small>
                    Notify when price moves{" "}
                    {alert.direction === "above" ? "above" : "below"} target
                  </small>
                </div>
                <div className="alert-row-target">
                  <small>TARGET PRICE</small>
                  <strong>{formatPrice(alert.targetPricePaise)}</strong>
                </div>
                <div className={`alert-row-live ${alert.direction}`}>
                  <small>LAST PRICE</small>
                  <strong>
                    {formatPrice(quotes[alert.symbol]?.lastPrice ?? 0)}
                  </strong>
                </div>
                <button
                  className="icon-button alert-delete"
                  onClick={() => deleteAlert(alert.id)}
                  aria-label={`Delete ${alert.symbol} alert`}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))
          ) : (
            <div className="alert-empty">
              <BellRing size={22} />
              <strong>No active alerts</strong>
              <span>Create an alert above to monitor a stock price.</span>
            </div>
          )}
        </div>
      </section>

      <section className="alert-list-section triggered-section">
        <div className="alert-list-heading">
          <div>
            <h2>Triggered alerts</h2>
            <span>{triggeredAlerts.length}</span>
          </div>
          <small>Already notified · won't trigger again</small>
        </div>
        <div className="alert-list-panel">
          {triggeredAlerts.length ? (
            triggeredAlerts.map((alert) => (
              <div className="price-alert-row triggered-row" key={alert.id}>
                <div className="alert-stock-mark triggered-mark">
                  <CheckCircle2 size={16} />
                </div>
                <div className="alert-row-main">
                  <strong>{alert.symbol}</strong>
                  <small>
                    Crossed {alert.direction === "above" ? "above" : "below"}{" "}
                    {formatPrice(alert.targetPricePaise)}
                  </small>
                </div>
                <div className="alert-row-target">
                  <small>TARGET PRICE</small>
                  <strong>{formatPrice(alert.targetPricePaise)}</strong>
                </div>
                <div className="alert-row-live">
                  <small>TRIGGERED AT</small>
                  <strong>{formatPrice(alert.triggeredPricePaise ?? 0)}</strong>
                  <small>
                    {alert.triggeredAt
                      ? new Date(alert.triggeredAt).toLocaleString("en-IN")
                      : ""}
                  </small>
                </div>
                <button
                  className="icon-button alert-delete"
                  onClick={() => deleteAlert(alert.id)}
                  aria-label={`Delete triggered ${alert.symbol} alert`}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))
          ) : (
            <div className="alert-empty">
              <Clock3 size={22} />
              <strong>No triggered alerts</strong>
              <span>Alerts will move here after their target is crossed.</span>
            </div>
          )}
        </div>
      </section>
      <p className="disclaimer page-disclaimer">
        Alerts use the app's simulated market feed. A notification is generated
        once when the LTP crosses the configured target.
      </p>
    </AlertsPage>
  );
}

export function PriceAlertToasts() {
  const notifications = useAlertsStore((state) => state.notifications);
  const dismiss = useAlertsStore((state) => state.dismissNotification);
  const handleDismiss = useCallback((id: string) => dismiss(id), [dismiss]);
  return (
    <AlertToasts
      className="price-alert-toasts"
      aria-live="polite"
      aria-atomic="false"
    >
      {notifications.map((toast) => (
        <Toast key={toast.id} toast={toast} onDismiss={handleDismiss} />
      ))}
    </AlertToasts>
  );
}

function Toast({
  toast,
  onDismiss,
}: {
  toast: {
    id: string;
    symbol: string;
    direction: AlertDirection;
    targetPricePaise: number;
    triggeredPricePaise: number;
  };
  onDismiss: (id: string) => void;
}) {
  useEffect(() => {
    const timer = window.setTimeout(() => onDismiss(toast.id), 6500);
    return () => window.clearTimeout(timer);
  }, [onDismiss, toast.id]);
  return (
    <div className="price-alert-toast" role="status">
      <div className="toast-bell">
        <BellRing size={17} />
      </div>
      <div>
        <strong>{toast.symbol} price alert</strong>
        <p>
          Price crossed {toast.direction} {formatPrice(toast.targetPricePaise)}{" "}
          · LTP {formatPrice(toast.triggeredPricePaise)}
        </p>
      </div>
      <button
        onClick={() => onDismiss(toast.id)}
        aria-label="Dismiss notification"
      >
        ×
      </button>
    </div>
  );
}
