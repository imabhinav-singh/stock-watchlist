import { useCallback, useEffect } from "react";
import { BellRing } from "lucide-react";
import { useAlertsStore } from "../../store/alertsStore";
import {
  AlertToast,
  AlertToastArea,
  AlertToastClose,
  AlertToastIcon,
} from "./styles";
import type { AlertDirection } from "../../types";
import { formatPrice } from "../../utils";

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
    <AlertToast role="status">
      <AlertToastIcon>
        <BellRing size={17} />
      </AlertToastIcon>
      <div>
        <strong>{toast.symbol} price alert</strong>
        <p>
          Price crossed {toast.direction} {formatPrice(toast.targetPricePaise)}{" "}
          · LTP {formatPrice(toast.triggeredPricePaise)}
        </p>
      </div>
      <AlertToastClose
        onClick={() => onDismiss(toast.id)}
        aria-label="Dismiss notification"
      >
        ×
      </AlertToastClose>
    </AlertToast>
  );
};

const PriceAlertToasts = () => {
  const notifications = useAlertsStore((state) => state.notifications);
  const dismiss = useAlertsStore((state) => state.dismissNotification);
  const handleDismiss = useCallback((id: string) => dismiss(id), [dismiss]);
  return (
    <AlertToastArea aria-live="polite" aria-atomic="false">
      {notifications.map((toast) => (
        <Toast key={toast.id} toast={toast} onDismiss={handleDismiss} />
      ))}
    </AlertToastArea>
  );
};

export default PriceAlertToasts;
