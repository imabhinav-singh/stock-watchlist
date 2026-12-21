import { useEffect, useState } from "react";
import {
  Activity,
  Plus,
  MoreHorizontal,
  Pencil,
  Trash2,
  TrendingUp,
  Wallet,
  X,
  BarChart3,
  ClipboardList,
  BriefcaseBusiness,
  CheckCircle2,
} from "lucide-react";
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
import { useWatchlistStore } from "./store/watchlistStore";
import { useMarketStore } from "./store/marketStore";
import { startMarketFeed } from "./services/mockMarketFeed";
import { startPersistence } from "./services/persistence";
import {
  startPortfolioPersistence,
  usePortfolioStore,
} from "./store/portfolioStore";
import type { TradeOrder } from "./types";
import { formatPrice } from "./utils";
import { WatchlistRow } from "./components/WatchlistRow";
import { MarketOverview } from "./features/market/MarketOverview";
import { StockPicker } from "./components/StockPicker";
import { TradingTicket } from "./components/TradingTicket";
import { STOCKS } from "./constants/stocks";
// @ts-expect-error CSS is loaded by the bundler and has no TypeScript module declaration.
import "./styles.css";

function MarketSummary() {
  const quotes = useMarketStore((state) => state.quotes);
  const values = Object.values(quotes);
  const gainers = values.filter(
    (quote) => quote.lastPrice >= quote.previousClose,
  ).length;
  const losers = values.length - gainers;
  return (
    <>
      <div className="summary-card">
        <div className="summary-icon">
          <TrendingUp size={18} />
        </div>
        <span>Advancing stocks</span>
        <strong className="positive">
          {gainers}
          <small> / {STOCKS.length}</small>
        </strong>
        <p>Compared with previous close</p>
      </div>
      <div className="summary-card">
        <div className="summary-icon">
          <Activity size={18} />
        </div>
        <span>Declining stocks</span>
        <strong className="negative">
          {losers}
          <small> / {STOCKS.length}</small>
        </strong>
        <p>Compared with previous close</p>
      </div>
    </>
  );
}

export default function App() {
  const watchlists = useWatchlistStore((s) => s.watchlists);
  const activeId = useWatchlistStore((s) => s.activeWatchlistId);
  const createWatchlist = useWatchlistStore((s) => s.createWatchlist);
  const renameWatchlist = useWatchlistStore((s) => s.renameWatchlist);
  const deleteWatchlist = useWatchlistStore((s) => s.deleteWatchlist);
  const addStock = useWatchlistStore((s) => s.addStock);
  const removeStock = useWatchlistStore((s) => s.removeStock);
  const reorderStocks = useWatchlistStore((s) => s.reorderStocks);
  const setActive = useWatchlistStore((s) => s.setActiveWatchlist);

  const [page, setPage] = useState<
    "watchlists" | "market" | "holdings" | "orders" | "confirmation"
  >("watchlists");
  const [confirmedOrder, setConfirmedOrder] = useState<TradeOrder | null>(null);
  const balancePaise = usePortfolioStore((state) => state.balancePaise);
  const holdings = usePortfolioStore((state) => state.holdings);
  const orders = usePortfolioStore((state) => state.orders);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [ticketSymbol, setTicketSymbol] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [nameDraft, setNameDraft] = useState("");
  const [newListOpen, setNewListOpen] = useState(false);
  const [newListName, setNewListName] = useState("");

  useEffect(() => {
    const stopFeed = startMarketFeed();
    const stopSync = startPersistence();
    const stopPortfolioSync = startPortfolioPersistence();
    return () => {
      stopFeed();
      stopSync();
      stopPortfolioSync();
    };
  }, []);

  const active = watchlists.find((w) => w.id === activeId) ?? watchlists[0];
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active: dragged, over } = event;
    if (over && dragged.id !== over.id && active) {
      reorderStocks(active.id, String(dragged.id), String(over.id));
    }
  }

  function saveRename() {
    if (active && nameDraft.trim()) renameWatchlist(active.id, nameDraft);
    setEditing(false);
  }

  function createList() {
    if (!newListName.trim()) return;
    createWatchlist(newListName);
    setNewListName("");
    setNewListOpen(false);
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">
            <Activity size={19} />
          </div>
          <span>
            market<span className="brand-light">desk</span>
          </span>
        </div>
        <div className="sidebar-label">WORKSPACE</div>
        <button
          className={`nav-item ${page === "watchlists" ? "active" : ""}`}
          onClick={() => setPage("watchlists")}
        >
          <BarChart3 size={17} /> Watchlists
        </button>
        <button
          className={`nav-item ${page === "market" ? "active" : ""}`}
          onClick={() => setPage("market")}
        >
          <Activity size={17} /> Live market
        </button>
        <button
          className={`nav-item ${page === "holdings" ? "active" : ""}`}
          onClick={() => setPage("holdings")}
        >
          <BriefcaseBusiness size={17} /> Holdings
        </button>
        <button
          className={`nav-item ${page === "orders" ? "active" : ""}`}
          onClick={() => setPage("orders")}
        >
          <ClipboardList size={17} /> Order history
        </button>
        <div className="sidebar-bottom">
          <div className="market-status">
            <span className="status-dot" />
            <div>
              <strong>Market feed active</strong>
              <small>Simulated · 60 ticks/sec</small>
            </div>
          </div>
          <div className="profile">
            <div className="avatar">A</div>
            <div>
              <strong>Personal workspace</strong>
              <small>Demo account</small>
            </div>
            <MoreHorizontal size={18} />
          </div>
        </div>
      </aside>

      <section className="main-content">
        <header className="topbar">
          <div className="breadcrumb">
            Workspace <span>/</span>{" "}
            <strong>
              {page === "market"
                ? "Live market"
                : page === "holdings"
                  ? "Holdings"
                  : page === "orders"
                    ? "Order history"
                    : page === "confirmation"
                      ? "Order confirmation"
                      : "Watchlists"}
            </strong>
          </div>
          <div className="topbar-right">
            <span className="market-pill">
              <span className="status-dot" /> Market simulation
            </span>
            <div className="top-avatar">A</div>
          </div>
        </header>

        <div className="page-content">
          {page === "market" ? (
            <MarketOverview />
          ) : page === "holdings" ? (
            <>
              <div className="page-heading">
                <div>
                  <div className="eyebrow">YOUR PORTFOLIO</div>
                  <h1>Holdings</h1>
                  <p>Positions created by your simulated trades.</p>
                </div>
              </div>
              <div className="portfolio-balance">
                <span>Available wallet balance</span>
                <strong>{formatPrice(balancePaise)}</strong>
              </div>
              <section className="portfolio-panel">
                <div className="portfolio-table-head">
                  <span>INSTRUMENT</span>
                  <span>QUANTITY</span>
                  <span>AVG. BUY PRICE</span>
                  <span>ACTION</span>
                </div>
                {Object.values(holdings).length ? (
                  Object.values(holdings)
                    .sort((a, b) => a.symbol.localeCompare(b.symbol))
                    .map((holding) => (
                      <div className="portfolio-row" key={holding.symbol}>
                        <strong>{holding.symbol}</strong>
                        <span>{holding.quantity}</span>
                        <span>{formatPrice(holding.averagePricePaise)}</span>
                        <button
                          className="small-button primary"
                          onClick={() => {
                            setTicketSymbol(holding.symbol);
                            setPage("holdings");
                          }}
                        >
                          Trade
                        </button>
                      </div>
                    ))
                ) : (
                  <div className="empty-state">
                    <div className="empty-icon">
                      <BriefcaseBusiness size={24} />
                    </div>
                    <h3>No holdings yet</h3>
                    <p>
                      Place a simulated buy order to create your first position.
                    </p>
                    <button
                      className="primary-button"
                      onClick={() => setPage("watchlists")}
                    >
                      Explore watchlists
                    </button>
                  </div>
                )}
              </section>
            </>
          ) : page === "orders" ? (
            <>
              <div className="page-heading">
                <div>
                  <div className="eyebrow">ACCOUNT ACTIVITY</div>
                  <h1>Order history</h1>
                  <p>Your completed simulated buy and sell orders.</p>
                </div>
              </div>
              <div className="portfolio-balance">
                <span>Available wallet balance</span>
                <strong>{formatPrice(balancePaise)}</strong>
              </div>
              <section className="portfolio-panel">
                <div className="portfolio-table-head order-history-head">
                  <span>ORDER</span>
                  <span>QUANTITY</span>
                  <span>EXECUTION PRICE</span>
                  <span>ORDER VALUE</span>
                </div>
                {orders.length ? (
                  orders.map((order) => (
                    <div
                      className="portfolio-row order-history-row"
                      key={order.id}
                    >
                      <div>
                        <strong>{order.symbol}</strong>
                        <small
                          className={
                            order.side === "BUY" ? "positive" : "negative"
                          }
                        >
                          {order.side} ·{" "}
                          {new Date(order.createdAt).toLocaleString("en-IN")}
                        </small>
                      </div>
                      <span>{order.quantity}</span>
                      <span>{formatPrice(order.pricePaise)}</span>
                      <strong>{formatPrice(order.totalPaise)}</strong>
                    </div>
                  ))
                ) : (
                  <div className="empty-state">
                    <div className="empty-icon">
                      <ClipboardList size={24} />
                    </div>
                    <h3>No orders yet</h3>
                    <p>Your completed orders will appear here, newest first.</p>
                  </div>
                )}
              </section>
            </>
          ) : page === "confirmation" && confirmedOrder ? (
            <>
              <section className="confirmation-panel">
                <div className="confirmation-icon">
                  <CheckCircle2 size={30} />
                </div>
                <div className="eyebrow">ORDER EXECUTED</div>
                <h1>
                  {confirmedOrder.side === "BUY" ? "Buy" : "Sell"} order
                  successful
                </h1>
                <p>
                  Your simulated order has been executed at the latest available
                  LTP.
                </p>
                <div className="confirmation-details">
                  <span>Order ID</span>
                  <strong>{confirmedOrder.id.slice(0, 8).toUpperCase()}</strong>
                  <span>Instrument</span>
                  <strong>{confirmedOrder.symbol}</strong>
                  <span>Quantity</span>
                  <strong>{confirmedOrder.quantity}</strong>
                  <span>Execution price</span>
                  <strong>{formatPrice(confirmedOrder.pricePaise)}</strong>
                  <span>Total value</span>
                  <strong>{formatPrice(confirmedOrder.totalPaise)}</strong>
                  <span>Wallet balance</span>
                  <strong>{formatPrice(balancePaise)}</strong>
                </div>
                <div className="dialog-actions">
                  <button
                    className="secondary-button"
                    onClick={() => setPage("orders")}
                  >
                    View order history
                  </button>
                  <button
                    className="primary-button"
                    onClick={() => setPage("holdings")}
                  >
                    View holdings
                  </button>
                </div>
              </section>
            </>
          ) : (
            <>
              <div className="page-heading">
                <div>
                  <div className="eyebrow">YOUR MARKET OVERVIEW</div>
                  <h1>Watchlists</h1>
                  <p>Track the stocks that matter to you.</p>
                </div>
                <button
                  className="primary-button"
                  onClick={() => setNewListOpen(true)}
                >
                  <Plus size={17} /> New watchlist
                </button>
              </div>

              <div className="summary-grid">
                <div className="summary-card">
                  <div className="summary-icon">
                    <Wallet size={18} />
                  </div>
                  <span>Tracked instruments</span>
                  <strong>
                    {new Set(watchlists.flatMap((w) => w.stocks)).size}
                    <small> / {STOCKS.length}</small>
                  </strong>
                  <p>Across all watchlists</p>
                </div>
                <MarketSummary />
              </div>

              <section className="watchlist-panel">
                <div className="watchlist-tabs">
                  <div className="tabs-scroll">
                    {watchlists.map((list) => (
                      <button
                        key={list.id}
                        className={`watchlist-tab ${list.id === active?.id ? "selected" : ""}`}
                        onClick={() => setActive(list.id)}
                      >
                        {list.name}
                        <span>{list.stocks.length}</span>
                      </button>
                    ))}
                  </div>
                  <button
                    className="add-tab"
                    onClick={() => setNewListOpen(true)}
                    aria-label="Create watchlist"
                  >
                    <Plus size={17} />
                  </button>
                </div>

                {active && (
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
                            <h2>{active.name}</h2>
                            <span>{active.stocks.length} instruments</span>
                          </>
                        )}
                      </div>
                      <div className="toolbar-actions">
                        <button
                          className="secondary-button"
                          onClick={() => setPickerOpen(true)}
                        >
                          <Plus size={16} /> Add stocks
                        </button>
                        <div className="menu-wrap">
                          <button
                            className="icon-button"
                            aria-label="Watchlist options"
                            onClick={() => setMenuOpen(!menuOpen)}
                          >
                            <MoreHorizontal />
                          </button>
                          {menuOpen && (
                            <div className="dropdown-menu">
                              <button
                                onClick={() => {
                                  setNameDraft(active.name);
                                  setEditing(true);
                                  setMenuOpen(false);
                                }}
                              >
                                <Pencil size={15} /> Rename watchlist
                              </button>
                              <button
                                className="danger-text"
                                disabled={watchlists.length === 1}
                                onClick={() => {
                                  if (
                                    window.confirm(`Delete "${active.name}"?`)
                                  )
                                    deleteWatchlist(active.id);
                                  setMenuOpen(false);
                                }}
                              >
                                <Trash2 size={15} /> Delete watchlist
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="table-head">
                      <span>INSTRUMENT</span>
                      <span>LAST PRICE</span>
                      <span>CHANGE / CHANGE %</span>
                      <span />
                    </div>
                    {active.stocks.length ? (
                      <DndContext
                        sensors={sensors}
                        collisionDetection={closestCenter}
                        onDragEnd={handleDragEnd}
                      >
                        <SortableContext
                          items={active.stocks}
                          strategy={verticalListSortingStrategy}
                        >
                          <div className="stock-list">
                            {active.stocks.map((symbol) => (
                              <WatchlistRow
                                key={symbol}
                                symbol={symbol}
                                onSelect={setTicketSymbol}
                                onRemove={(s) => removeStock(active.id, s)}
                              />
                            ))}
                          </div>
                        </SortableContext>
                      </DndContext>
                    ) : (
                      <div className="empty-state">
                        <div className="empty-icon">
                          <BarChart3 size={24} />
                        </div>
                        <h3>Your watchlist is empty</h3>
                        <p>
                          Add stocks to start tracking their live simulated
                          prices.
                        </p>
                        <button
                          className="primary-button"
                          onClick={() => setPickerOpen(true)}
                        >
                          <Plus size={16} /> Add your first stock
                        </button>
                      </div>
                    )}
                    <div className="table-footer">
                      <span>
                        <span className="status-dot" /> Prices updating
                        automatically
                      </span>
                      <span>Drag rows to reorder · Select a row to trade</span>
                    </div>
                  </>
                )}
              </section>
              <p className="disclaimer page-disclaimer">
                Market data is simulated for demonstration purposes only. This
                is not investment advice.
              </p>
            </>
          )}
        </div>
      </section>

      {pickerOpen && active && (
        <StockPicker
          existing={active.stocks}
          onAdd={(symbol) => addStock(active.id, symbol)}
          onClose={() => setPickerOpen(false)}
        />
      )}
      {ticketSymbol && (
        <TradingTicket
          symbol={ticketSymbol}
          onClose={() => setTicketSymbol(null)}
          onSuccess={(order) => {
            setConfirmedOrder(order);
            setTicketSymbol(null);
            setPage("confirmation");
          }}
        />
      )}
      {newListOpen && (
        <div
          className="modal-backdrop"
          onMouseDown={(e) =>
            e.target === e.currentTarget && setNewListOpen(false)
          }
        >
          <section
            className="dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="new-list-title"
          >
            <div className="dialog-heading">
              <div>
                <span className="eyebrow">WORKSPACE</span>
                <h2 id="new-list-title">Create watchlist</h2>
              </div>
              <button
                className="icon-button"
                onClick={() => setNewListOpen(false)}
                aria-label="Close"
              >
                <X />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                createList();
              }}
            >
              <label className="field-label" htmlFor="watchlist-name">
                Watchlist name
              </label>
              <input
                id="watchlist-name"
                className="quantity-input"
                autoFocus
                maxLength={40}
                placeholder="e.g. Long-term picks"
                value={newListName}
                onChange={(e) => setNewListName(e.target.value)}
              />
              <div className="dialog-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => setNewListOpen(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="primary-button"
                  disabled={!newListName.trim()}
                >
                  Create watchlist
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </main>
  );
}
