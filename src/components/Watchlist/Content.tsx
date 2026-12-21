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
import { StatusDot } from "../styles";
import {
  StyledEmptyIcon,
  StyledEmptyStateCell,
  StyledListFooter,
  StyledListFooterContent,
  StyledListHeader,
  StyledListTable,
  StyledTableScroll,
  StyledListTitle,
  StyledTextAction,
  StyledToolbarActions,
  StyledWatchlistToolbar,
} from "./styles";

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
      <StyledWatchlistToolbar>
        <StyledListTitle>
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
              <StyledTextAction type="submit">Save</StyledTextAction>
            </form>
          ) : (
            <>
              <h2>{list.name}</h2>
              <span>{list.stocks.length} instruments</span>
            </>
          )}
        </StyledListTitle>
        <StyledToolbarActions>
          {list.stocks.length ? (
            <SecondaryButton onClick={() => openStocksList()}>
              <Plus size={16} /> Add stocks
            </SecondaryButton>
          ) : null}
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
            <IconButton aria-label="Watchlist options">
              <MoreHorizontal />
            </IconButton>
          </Dropdown>
        </StyledToolbarActions>
      </StyledWatchlistToolbar>
      {list.stocks.length ? (
        <StyledTableScroll>
          <StyledListTable>
            <colgroup>
              <col style={{ width: "38px" }} />
              <col style={{ width: "34%" }} />
              <col style={{ width: "22%" }} />
              <col style={{ width: "25%" }} />
              <col style={{ width: "42px" }} />
            </colgroup>
            <thead>
              <StyledListHeader>
                <th aria-label="Reorder" />
                <th scope="col">INSTRUMENT</th>
                <th scope="col">LAST PRICE</th>
                <th scope="col">CHANGE / CHANGE %</th>
                <th aria-label="Remove" />
              </StyledListHeader>
            </thead>
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext
                items={list.stocks}
                strategy={verticalListSortingStrategy}
              >
                <tbody>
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
            <tfoot>
              <StyledListFooter>
                <td colSpan={5}>
                  <StyledListFooterContent>
                    <span>
                      <StatusDot /> Prices updating automatically
                    </span>
                    <span>Drag rows to reorder · Select a row to trade</span>
                  </StyledListFooterContent>
                </td>
              </StyledListFooter>
            </tfoot>
          </StyledListTable>
        </StyledTableScroll>
      ) : (
        <StyledEmptyStateCell>
          <StyledEmptyIcon>
            <BarChart3 size={24} />
          </StyledEmptyIcon>
          <h3>Your watchlist is empty</h3>
          <p>Add stocks to start tracking their live simulated prices.</p>
          <PrimaryButton onClick={() => openStocksList()}>
            <Plus size={16} /> Add your first stock
          </PrimaryButton>
        </StyledEmptyStateCell>
      )}
    </>
  );
};

export default WatchListContent;
