import { Typography } from "antd";
import HoldingsPortfolio from "../components/Portfolio/HoldingsPortfolio";
import { Eyebrow, PageHeading, PortfolioBalance } from "../components/styles";
import { formatPrice } from "../utils";

const HoldingsPage = ({
  balancePaise,
  onTrade,
}: {
  balancePaise: number;
  onTrade: (symbol: string) => void;
}) => {
  return (
    <>
      <PageHeading>
        <div>
          <Eyebrow>YOUR PORTFOLIO</Eyebrow>
          <Typography.Title level={1}>Holdings</Typography.Title>
          <Typography.Paragraph type="secondary">
            Live performance of your open stock positions.
          </Typography.Paragraph>
        </div>
      </PageHeading>
      <PortfolioBalance>
        <Typography.Text type="secondary">
          Available wallet balance
        </Typography.Text>
        <Typography.Title level={4}>
          {formatPrice(balancePaise)}
        </Typography.Title>
      </PortfolioBalance>
      <HoldingsPortfolio onTrade={onTrade} />
    </>
  );
};

export default HoldingsPage;
