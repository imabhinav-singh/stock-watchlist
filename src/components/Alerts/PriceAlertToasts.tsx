import { useEffect, useRef } from "react";
import { notification } from "antd";
import { BellRing } from "lucide-react";
import { useAlertsStore } from "../../store/alertsStore";
import { formatPrice } from "../../utils";
import { AlertToast } from "../../types";

const getNotificationConfig = (alert: AlertToast) => ({
  key: alert.id,
  message: `${alert.symbol} price alert`,
  description: `Price crossed ${alert.direction} ${formatPrice(alert.targetPricePaise)} · LTP ${formatPrice(alert.triggeredPricePaise)}`,
  icon: <BellRing size={17} />,
  duration: 6.5,
});

const PriceAlertToasts = () => {
  const [api, contextHolder] = notification.useNotification();
  const notifications = useAlertsStore((state) => state.notifications);
  const dismiss = useAlertsStore((state) => state.dismissNotification);
  const openIds = useRef(new Set<string>());

  useEffect(() => {
    const currentIds = new Set(notifications.map(({ id }) => id));

    notifications.forEach((alert) => {
      if (openIds.current.has(alert.id)) return;
      openIds.current.add(alert.id);
      api.open({
        ...getNotificationConfig(alert),
        onClose: () => {
          openIds.current.delete(alert.id);
          dismiss(alert.id);
        },
      });
    });

    openIds.current.forEach((id) => {
      if (currentIds.has(id)) return;
      openIds.current.delete(id);
      api.destroy(id);
    });
  }, [api, dismiss, notifications]);

  return contextHolder;
};

export default PriceAlertToasts;
