import { Plus } from "lucide-react";
import { PrimaryButton } from "../../styles/controls";
import { Eyebrow, PageHeading } from "../styles";

const Header = ({
  openNewWatchlistDialog,
}: {
  openNewWatchlistDialog: () => void;
}) => {
  return (
    <PageHeading>
      <div>
        <Eyebrow>YOUR MARKET OVERVIEW</Eyebrow>
        <h1>Watchlists</h1>
        <p>Track the stocks that matter to you.</p>
      </div>
      <PrimaryButton onClick={() => openNewWatchlistDialog()}>
        <Plus size={17} /> New watchlist
      </PrimaryButton>
    </PageHeading>
  );
};

export default Header;
