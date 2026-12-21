import HoldingsPortfolio from "../components/HoldingsPortfolio";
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
      <div className="page-heading">
        <div>
          <div className="eyebrow">YOUR PORTFOLIO</div>
          <h1>Holdings</h1>
          <p>Live performance of your open stock positions.</p>
        </div>
      </div>
      <div className="portfolio-balance">
        <span>Available wallet balance</span>
        <strong>{formatPrice(balancePaise)}</strong>
      </div>
      <HoldingsPortfolio onTrade={onTrade} />
    </>
  );
};

export default HoldingsPage;
