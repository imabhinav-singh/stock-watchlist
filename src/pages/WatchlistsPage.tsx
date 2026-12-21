import { useState } from "react";
import { Tabs } from "antd";
import { Plus } from "lucide-react";
import StockPicker from "../components/Dialogs/StockPicker";
import WatchListContent from "../components/Watchlist/Content";
import CreateWatchlistModal from "../components/Watchlist/CreateWatchlistModal";
import Header from "../components/Watchlist/Header";
import Summary from "../components/Watchlist/Summary";
import { Disclaimer } from "../components/styles";
import {
  WatchlistPanel,
  WatchlistTabCount,
  WatchlistTabLabel,
  WatchlistTabs,
} from "../components/Watchlist/styles";
import useWatchlistActions from "../hooks/useWatchlistActions";
import { useWatchlistStore } from "../store/watchlistStore";
import { IconButton } from "../styles/controls";

const WatchlistsPage = ({ onTrade }: { onTrade: (symbol: string) => void }) => {
  const watchlists = useWatchlistStore((state) => state.watchlists);
  const activeId = useWatchlistStore((state) => state.activeWatchlistId);
  const actions = useWatchlistActions();
  const [pickerOpen, setPickerOpen] = useState(false);
  const [newListOpen, setNewListOpen] = useState(false);
  const active =
    watchlists.find((watchlist) => watchlist.id === activeId) ?? watchlists[0];

  function createList(name: string) {
    if (!name.trim()) return;
    actions.createWatchlist(name);
    setNewListOpen(false);
  }

  return (
    <>
      <Header openNewWatchlistDialog={() => setNewListOpen(true)} />
      <Summary watchlists={watchlists} />
      <WatchlistPanel>
        <WatchlistTabs>
          <Tabs
            activeKey={activeId}
            onChange={actions.setActiveWatchlist}
            items={watchlists.map((list) => ({
              key: list.id,
              label: (
                <WatchlistTabLabel>
                  {list.name}
                  <WatchlistTabCount>{list.stocks.length}</WatchlistTabCount>
                </WatchlistTabLabel>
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
                onClick={() => setNewListOpen(true)}
                aria-label="Create watchlist"
                title="Create watchlist"
              >
                <Plus size={17} />
              </IconButton>
            }
          />
        </WatchlistTabs>
      </WatchlistPanel>
      <Disclaimer>
        Market data is simulated for demonstration purposes only. This is not
        investment advice.
      </Disclaimer>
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
