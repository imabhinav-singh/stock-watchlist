import { useMemo, useState } from "react";
import { Button, Empty, Tag, Typography } from "antd";
import { BellRing, Plus, Clock3 } from "lucide-react";
import AlertCreateForm from "../../components/Alerts/AlertCreateForm";
import AlertList from "../../components/Alerts/AlertList";
import { Eyebrow } from "../../components/styles";
import { useMarketStore } from "../../store/marketStore";
import { useAlertsStore } from "../../store/alertsStore";
import type { PriceAlert } from "../../types";
import { formatPrice } from "../../utils";
import {
  AlertDisclaimer,
  AlertsActions,
  AlertsHeading,
  AlertsPageRoot,
} from "./styles";

const PriceAlerts = () => {
  const alerts = useAlertsStore((state) => state.alerts);
  const deleteAlert = useAlertsStore((state) => state.deleteAlert);
  const quotes = useMarketStore((state) => state.quotes);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const activeAlerts = useMemo(
    () => alerts.filter((alert) => alert.status === "active"),
    [alerts],
  );
  const triggeredAlerts = useMemo(
    () => alerts.filter((alert) => alert.status === "triggered"),
    [alerts],
  );

  return (
    <AlertsPageRoot>
      <AlertsHeading>
        <div>
          <Eyebrow>MARKET MONITORING</Eyebrow>
          <Typography.Title level={1}>Price alerts</Typography.Title>
          <Typography.Paragraph type="secondary">
            Get notified when a stock crosses your target price.
          </Typography.Paragraph>
        </div>
        <AlertsActions>
          <Tag>
            <BellRing size={16} />
            <span>{activeAlerts.length} active</span>
          </Tag>
          <Button
            type="primary"
            icon={<Plus size={15} />}
            onClick={() => setIsCreateModalOpen(true)}
          >
            Create alert
          </Button>
        </AlertsActions>
      </AlertsHeading>

      <AlertCreateForm
        isFormOpen={isCreateModalOpen}
        onFormClose={() => setIsCreateModalOpen(false)}
      />

      <AlertList
        alertList={activeAlerts}
        title="Active alerts"
        subtitle="Waiting for a price crossing"
        emptyListView={
          <Empty
            image={<BellRing size={22} />}
            description={
              <>
                <Typography.Text strong>No active alerts</Typography.Text>
                <Typography.Paragraph type="secondary">
                  Create an alert above to monitor a stock price.
                </Typography.Paragraph>
              </>
            }
          />
        }
        deleteAlert={deleteAlert}
        getRowText={(alert: PriceAlert) =>
          `Notify when price moves ${alert.direction === "above" ? "above" : "below"} target`
        }
        getLiveMetricText={(alert: PriceAlert) => (
          <>
            <Typography.Text type="secondary">LAST PRICE</Typography.Text>
            <Typography.Text strong>
              {formatPrice(quotes[alert.symbol]?.lastPrice ?? 0)}
            </Typography.Text>
          </>
        )}
      />

      <AlertList
        alertList={triggeredAlerts}
        isTriggeredList
        title="Triggered alerts"
        subtitle="Already notified · won't trigger again"
        emptyListView={
          <Empty
            image={<Clock3 size={22} />}
            description={
              <>
                <Typography.Text strong>No triggered alerts</Typography.Text>
                <Typography.Paragraph type="secondary">
                  Alerts will move here after their target is crossed.
                </Typography.Paragraph>
              </>
            }
          />
        }
        deleteAlert={deleteAlert}
        getRowText={(alert: PriceAlert) =>
          `Crossed ${alert.direction === "above" ? "above" : "below"} ${formatPrice(alert.targetPricePaise)}`
        }
        getLiveMetricText={(alert: PriceAlert) => (
          <>
            <Typography.Text type="secondary">TRIGGERED AT</Typography.Text>
            <Typography.Text strong>
              {formatPrice(alert.triggeredPricePaise ?? 0)}
            </Typography.Text>
            <Typography.Text type="secondary" style={{ fontSize: 12 }}>
              {alert.triggeredAt
                ? new Date(alert.triggeredAt).toLocaleString("en-IN")
                : ""}
            </Typography.Text>
          </>
        )}
      />

      <AlertDisclaimer type="secondary">
        Alerts use the app's simulated market feed. A notification is generated
        once when the LTP crosses the configured target.
      </AlertDisclaimer>
    </AlertsPageRoot>
  );
};

export default PriceAlerts;
