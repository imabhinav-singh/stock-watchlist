import { useCallback, useEffect } from "react";
import { BellRing } from "lucide-react";
import { useAlertsStore } from "../store/alertsStore";
import { AlertToasts } from "../styles/AlertsPage";
import type { AlertDirection } from "../types";
import { formatPrice } from "../utils";

const Toast = ({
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
}) => {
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
};

const PriceAlertToasts = () => {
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
};

export default PriceAlertToasts;
