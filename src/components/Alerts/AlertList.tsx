import { Button, Typography } from "antd";
import { CheckCircle2, Trash2 } from "lucide-react";
import { PriceAlert } from "../../types";
import { formatPrice } from "../../utils";
import {
  AlertListHeading,
  AlertListPanel,
  AlertListSection,
  AlertLiveMetric,
  AlertRow,
  AlertRowMetric,
  AlertRowText,
  AlertStockMark,
} from "./styles";
import { ReactNode } from "react";

const AlertList = ({
  alertList,
  title,
  subtitle,
  getRowText,
  getLiveMetricText,
  emptyListView,
  isTriggeredList = false,
  deleteAlert,
}: {
  alertList: PriceAlert[];
  title: string;
  subtitle: string;
  getRowText: (alert: PriceAlert) => string;
  getLiveMetricText: (alert: PriceAlert) => ReactNode;
  emptyListView: ReactNode;
  isTriggeredList?: boolean;
  deleteAlert: (id: string) => void;
}) => {
  return (
    <AlertListSection>
      <AlertListHeading>
        <div>
          <Typography.Title level={5}>{title}</Typography.Title>
          <span>{alertList.length}</span>
        </div>
        <Typography.Text type="secondary">{subtitle}</Typography.Text>
      </AlertListHeading>
      <AlertListPanel>
        {alertList.length
          ? alertList.map((alert) => (
              <AlertRow $triggered={isTriggeredList} key={alert.id}>
                <AlertStockMark $triggered={isTriggeredList}>
                  {isTriggeredList ? (
                    <CheckCircle2 size={16} />
                  ) : (
                    alert.symbol.slice(0, 2)
                  )}
                </AlertStockMark>
                <AlertRowText>
                  <Typography.Text strong>{alert.symbol}</Typography.Text>
                  <Typography.Text type="secondary">
                    {getRowText(alert)}
                  </Typography.Text>
                </AlertRowText>
                <AlertRowMetric>
                  <Typography.Text type="secondary">
                    TARGET PRICE
                  </Typography.Text>
                  <Typography.Text strong>
                    {formatPrice(alert.targetPricePaise)}
                  </Typography.Text>
                </AlertRowMetric>
                <AlertLiveMetric
                  $triggered={isTriggeredList}
                  $direction={alert.direction}
                >
                  {getLiveMetricText(alert)}
                </AlertLiveMetric>
                <Button
                  type="default"
                  danger
                  icon={<Trash2 size={16} />}
                  onClick={() => deleteAlert(alert.id)}
                  aria-label={`Delete ${isTriggeredList ? "triggered " : ""}${alert.symbol} alert`}
                />
              </AlertRow>
            ))
          : emptyListView}
      </AlertListPanel>
    </AlertListSection>
  );
};

export default AlertList;
