import { useState } from "react";
import { Tabs } from "antd";
import { Plus } from "lucide-react";

import StockPicker from "../components/StockPicker";
import WatchListContent from "../components/Watchlist/Content";
import { useWatchlistStore } from "../store/watchlistStore";
import { IconButton } from "../styles/controls";
import useWatchlistActions from "../hooks/useWatchlistActions";
import Header from "../components/Watchlist/Header";
import Summary from "../components/Watchlist/Summary";
import CreateWatchlistModal from "../components/Watchlist/CreateWatchlistModal";

const WatchlistsPage = ({ onTrade }: { onTrade: (symbol: string) => void }) => {
  const watchlists = useWatchlistStore((s) => s.watchlists);
  const activeId = useWatchlistStore((s) => s.activeWatchlistId);
  const actions = useWatchlistActions();
  const [pickerOpen, setPickerOpen] = useState(false);
  const [newListOpen, setNewListOpen] = useState(false);
  const active =
    watchlists.find((watchlist) => watchlist.id === activeId) ?? watchlists[0];

  const createList = (name: string) => {
    if (!name.trim()) return;
    actions.createWatchlist(name);
    setNewListOpen(false);
  };

  return (
    <>
      <Header openNewWatchlistDialog={() => setNewListOpen(true)} />
      <Summary watchlists={watchlists} />
      <section className="watchlist-panel">
        <Tabs
          className="watchlist-tabs"
          activeKey={activeId}
          onChange={actions.setActiveWatchlist}
          items={watchlists.map((list) => ({
            key: list.id,
            label: (
              <span className="watchlist-tab-label">
                {list.name}
                <span className="watchlist-tab-count">
                  {list.stocks.length}
                </span>
              </span>
            ),
            children:
              list.id === activeId ? (
                <WatchListContent
                  list={list}
                  onTrade={onTrade}
                  openStocksList={() => setPickerOpen(true)}
                />
              ) : null,
          }))}
          tabBarExtraContent={
            <IconButton
              className="icon-button"
              onClick={() => setNewListOpen(true)}
              aria-label="Create watchlist"
              title="Create watchlist"
            >
              <Plus size={17} />
            </IconButton>
          }
        />
      </section>
      <p className="disclaimer page-disclaimer">
        Market data is simulated for demonstration purposes only. This is not
        investment advice.
      </p>
      {pickerOpen && active && (
        <StockPicker
          existing={active.stocks}
          onAdd={(symbol) => actions.addStock(active.id, symbol)}
          onClose={() => setPickerOpen(false)}
        />
      )}
      <CreateWatchlistModal
        open={newListOpen}
        onClose={() => setNewListOpen(false)}
        onCreate={createList}
      />
    </>
  );
};

export default WatchlistsPage;
