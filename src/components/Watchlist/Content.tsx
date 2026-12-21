import { useState } from "react";
import { Dropdown } from "antd";
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { BarChart3, MoreHorizontal, Pencil, Plus, Trash2 } from "lucide-react";
import { WatchlistRow } from "./Row";
import {
  IconButton,
  PrimaryButton,
  SecondaryButton,
} from "../../styles/controls";
import { Watchlist } from "../../types";
import { useWatchlistStore } from "../../store/watchlistStore";
import useWatchlistActions from "../../hooks/useWatchlistActions";

const WatchListContent = ({
  list,
  onTrade,
  openStocksList,
}: {
  list: Watchlist;
  onTrade: (symbol: string) => void;
  openStocksList: () => void;
}) => {
  const [editing, setEditing] = useState(false);
  const [nameDraft, setNameDraft] = useState("");
  const actions = useWatchlistActions();
  const watchlistCount = useWatchlistStore((state) => state.watchlists.length);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active: dragged, over } = event;
    if (over && dragged.id !== over.id && list)
      actions.reorderStocks(list.id, String(dragged.id), String(over.id));
  }
  function saveRename() {
    if (list && nameDraft.trim()) actions.renameWatchlist(list.id, nameDraft);
    setEditing(false);
  }

  return (
    <>
      <div className="watchlist-toolbar">
        <div className="list-title">
          {editing ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                saveRename();
              }}
            >
              <input
                autoFocus
                value={nameDraft}
                onChange={(e) => setNameDraft(e.target.value)}
                onBlur={saveRename}
                aria-label="Watchlist name"
              />
              <button className="text-action" type="submit">
                Save
              </button>
            </form>
          ) : (
            <>
              <h2>{list.name}</h2>
              <span>{list.stocks.length} instruments</span>
            </>
          )}
        </div>
        <div className="toolbar-actions">
          <SecondaryButton
            className="secondary-button"
            onClick={() => openStocksList()}
          >
            <Plus size={16} /> Add stocks
          </SecondaryButton>
          <Dropdown
            trigger={["click"]}
            placement="bottomRight"
            menu={{
              items: [
                {
                  key: "rename",
                  icon: <Pencil size={15} />,
                  label: "Rename watchlist",
                },
                { type: "divider" },
                {
                  key: "delete",
                  icon: <Trash2 size={15} />,
                  label: "Delete watchlist",
                  danger: true,
                  disabled: watchlistCount <= 1,
                },
              ],
              onClick: ({ key }) => {
                if (key === "rename") {
                  setNameDraft(list.name);
                  setEditing(true);
                }
                if (
                  key === "delete" &&
                  window.confirm(`Delete "${list.name}"?`)
                ) {
                  actions.deleteWatchlist(list.id);
                }
              },
            }}
          >
            <IconButton className="icon-button" aria-label="Watchlist options">
              <MoreHorizontal />
            </IconButton>
          </Dropdown>
        </div>
      </div>
      <div className="watchlist-table-scroll">
        <table className="watchlist-table">
          <colgroup>
            <col className="drag-column" />
            <col className="instrument-column" />
            <col className="price-column" />
            <col className="change-column" />
            <col className="remove-column" />
          </colgroup>
          <thead>
            <tr className="table-head">
              <th aria-label="Reorder" />
              <th scope="col">INSTRUMENT</th>
              <th scope="col">LAST PRICE</th>
              <th scope="col">CHANGE / CHANGE %</th>
              <th aria-label="Remove" />
            </tr>
          </thead>
          {list.stocks.length ? (
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext
                items={list.stocks}
                strategy={verticalListSortingStrategy}
              >
                <tbody className="stock-list">
                  {list.stocks.map((symbol) => (
                    <WatchlistRow
                      key={symbol}
                      symbol={symbol}
                      onSelect={onTrade}
                      onRemove={(s) => actions.removeStock(list.id, s)}
                    />
                  ))}
                </tbody>
              </SortableContext>
            </DndContext>
          ) : (
            <tbody>
              <tr>
                <td className="empty-state-cell" colSpan={5}>
                  <div className="empty-icon">
                    <BarChart3 size={24} />
                  </div>
                  <h3>Your watchlist is empty</h3>
                  <p>
                    Add stocks to start tracking their live simulated prices.
                  </p>
                  <PrimaryButton
                    className="primary-button"
                    onClick={() => openStocksList()}
                  >
                    <Plus size={16} /> Add your first stock
                  </PrimaryButton>
                </td>
              </tr>
            </tbody>
          )}
          <tfoot>
            <tr className="table-footer">
              <td colSpan={5}>
                <span>
                  <span className="status-dot" /> Prices updating automatically
                </span>
                <span>Drag rows to reorder · Select a row to trade</span>
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </>
  );
};

export default WatchListContent;
