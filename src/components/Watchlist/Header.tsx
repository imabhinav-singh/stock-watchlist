import { Plus } from "lucide-react";
import { PrimaryButton } from "../../styles/controls";

const Header = ({
  openNewWatchlistDialog,
}: {
  openNewWatchlistDialog: () => void;
}) => {
  return (
    <div className="page-heading">
      <div>
        <div className="eyebrow">YOUR MARKET OVERVIEW</div>
        <h1>Watchlists</h1>
        <p>Track the stocks that matter to you.</p>
      </div>
      <PrimaryButton
        className="primary-button"
        onClick={() => openNewWatchlistDialog()}
      >
        <Plus size={17} /> New watchlist
      </PrimaryButton>
    </div>
  );
};

export default Header;
