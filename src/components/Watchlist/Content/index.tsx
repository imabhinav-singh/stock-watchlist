import { useState } from "react";
import { Button, Dropdown, Input, Modal, Tag, Typography } from "antd";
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
import { WatchlistRow } from "../ListRow";
import { Watchlist } from "../../../types";
import { useWatchlistStore } from "../../../store/watchlistStore";
import useWatchlistActions from "../../../hooks/useWatchlistActions";
import { StatusDot } from "../../styles";
import {
  StyledEmptyIcon,
  StyledEmptyStateCell,
  StyledListFooter,
  StyledListFooterContent,
  StyledListHeader,
  StyledListTable,
  StyledTableScroll,
  StyledListTitle,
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
              <Input
                autoFocus
                maxLength={40}
                value={nameDraft}
                onChange={(e) => setNameDraft(e.target.value)}
                aria-label="Watchlist name"
              />
              <Button type="link" htmlType="submit">
                Save
              </Button>
              <Button
                type="text"
                htmlType="button"
                onClick={() => setEditing(false)}
              >
                Cancel
              </Button>
            </form>
          ) : (
            <>
              <Typography.Title level={5}>{list.name}</Typography.Title>
              <Tag>{list.stocks.length} instruments</Tag>
            </>
          )}
        </StyledListTitle>
        <StyledToolbarActions>
          {list.stocks.length ? (
            <Button type="default" onClick={() => openStocksList()}>
              <Plus size={16} /> Add stocks
            </Button>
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
                if (key === "delete") {
                  Modal.confirm({
                    title: "Delete watchlist?",
                    content: `Delete "${list.name}"?`,
                    okText: "Delete",
                    okButtonProps: { danger: true },
                    onOk: () => actions.deleteWatchlist(list.id),
                  });
                }
              },
            }}
          >
            <Button
              type="default"
              icon={<MoreHorizontal />}
              aria-label="Watchlist options"
              title="Watchlist options"
            />
          </Dropdown>
        </StyledToolbarActions>
      </StyledWatchlistToolbar>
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
                    <th scope="col">
                      <Typography.Text>INSTRUMENT</Typography.Text>
                    </th>
                    <th scope="col">
                      <Typography.Text>LAST PRICE</Typography.Text>
                    </th>
                    <th scope="col">
                      <Typography.Text>CHANGE / CHANGE %</Typography.Text>
                    </th>
                    <th aria-label="Remove" />
                  </StyledListHeader>
                </thead>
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
                <tfoot>
                  <StyledListFooter>
                    <td colSpan={5}>
                      <StyledListFooterContent>
                        <Typography.Text type="secondary">
                          <StatusDot /> Prices updating automatically
                        </Typography.Text>
                        <Typography.Text type="secondary">
                          Drag rows to reorder · Select a row to trade
                        </Typography.Text>
                      </StyledListFooterContent>
                    </td>
                  </StyledListFooter>
                </tfoot>
              </StyledListTable>
            </StyledTableScroll>
          </SortableContext>
        </DndContext>
      ) : (
        <StyledEmptyStateCell>
          <StyledEmptyIcon>
            <BarChart3 size={24} />
          </StyledEmptyIcon>
          <Typography.Title level={5}>Your watchlist is empty</Typography.Title>
          <Typography.Paragraph type="secondary">
            Add stocks to start tracking their live simulated prices.
          </Typography.Paragraph>
          <Button type="primary" onClick={() => openStocksList()}>
            <Plus size={16} /> Add your first stock
          </Button>
        </StyledEmptyStateCell>
      )}
    </>
  );
};

export default WatchListContent;
