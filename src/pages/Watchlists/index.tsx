import { useState } from "react";
import { Button, Space, Tabs, Tag } from "antd";
import { Plus } from "lucide-react";
import StockPicker from "../../components/Watchlist/StockPicker";
import WatchListContent from "../../components/Watchlist/Content";
import CreateWatchlistModal from "../../components/Watchlist/CreateWatchlistModal";
import Header from "../../components/Watchlist/Header";
import Summary from "../../components/Watchlist/Summary";
import { Disclaimer } from "../../components/styles";
import useWatchlistActions from "../../hooks/useWatchlistActions";
import { useWatchlistStore } from "../../store/watchlistStore";
import {
  WatchlistPanel,
  WatchlistTabs,
} from "./styles";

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
                <Space size={8}>
                  {list.name}
                  <Tag>{list.stocks.length}</Tag>
                </Space>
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
              <Button
                type="default"
                icon={<Plus size={17} />}
                onClick={() => setNewListOpen(true)}
                aria-label="Create watchlist"
                title="Create watchlist"
              />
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
