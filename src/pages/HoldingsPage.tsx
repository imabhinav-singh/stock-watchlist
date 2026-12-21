import HoldingsPortfolio from "../components/Portfolio/HoldingsPortfolio";
import { PortfolioBalance } from "../components/Portfolio/styles";
import { Eyebrow, PageHeading } from "../components/styles";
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
          <h1>Holdings</h1>
          <p>Live performance of your open stock positions.</p>
        </div>
      </PageHeading>
      <PortfolioBalance>
        <span>Available wallet balance</span>
        <strong>{formatPrice(balancePaise)}</strong>
      </PortfolioBalance>
      <HoldingsPortfolio onTrade={onTrade} />
    </>
  );
};

export default HoldingsPage;
