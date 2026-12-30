import { Button, Typography } from "antd";
import { Plus } from "lucide-react";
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
        <Typography.Title level={1}>Watchlists</Typography.Title>
        <Typography.Paragraph type="secondary">
          Track the stocks that matter to you.
        </Typography.Paragraph>
      </div>
      <Button type="primary" onClick={() => openNewWatchlistDialog()}>
        <Plus size={17} /> New watchlist
      </Button>
    </PageHeading>
  );
};

export default Header;
