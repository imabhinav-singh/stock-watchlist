import { create } from "zustand";
import type { PersistedState, Watchlist } from "../types";
import { STOCK_BY_SYMBOL } from "../constants/stocks";

const STORAGE_KEY = "stock-watchlist:v1";

function makeDefault(): Watchlist {
  const now = Date.now();
  return {
    id: crypto.randomUUID(),
    name: "My Watchlist",
    stocks: ["RELIANCE", "TCS", "INFY", "HDFCBANK", "ICICIBANK"],
    createdAt: now,
    updatedAt: now,
  };
}

function validWatchlist(value: unknown): value is Watchlist {
  if (!value || typeof value !== "object") return false;
  const item = value as Watchlist;
  return (
    typeof item.id === "string" &&
    typeof item.name === "string" &&
    Array.isArray(item.stocks) &&
    item.stocks.every(
      (s) => typeof s === "string" && Boolean(STOCK_BY_SYMBOL[s]),
    )
  );
}

export function readPersistedState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      if (parsed.version === 1 && Array.isArray(parsed.watchlists)) {
        const watchlists = parsed.watchlists
          .filter(validWatchlist)
          .map((w) => ({
            ...w,
            stocks: [...new Set(w.stocks)],
          }));
        if (watchlists.length) {
          const activeWatchlistId = watchlists.some(
            (w) => w.id === parsed.activeWatchlistId,
          )
            ? parsed.activeWatchlistId!
            : watchlists[0].id;
          return {
            version: 1,
            revision: Number(parsed.revision) || 0,
            activeWatchlistId,
            watchlists,
          };
        }
      }
    }
  } catch {
    // Corrupt or unavailable storage: recover with a clean default.
  }
  const initial = makeDefault();
  return {
    version: 1,
    revision: 0,
    activeWatchlistId: initial.id,
    watchlists: [initial],
  };
}

interface WatchlistState extends PersistedState {
  createWatchlist: (name: string) => void;
  renameWatchlist: (id: string, name: string) => void;
  deleteWatchlist: (id: string) => void;
  addStock: (id: string, symbol: string) => void;
  removeStock: (id: string, symbol: string) => void;
  reorderStocks: (id: string, activeSymbol: string, overSymbol: string) => void;
  setActiveWatchlist: (id: string) => void;
  replaceFromRemote: (state: PersistedState) => void;
}

const initial = readPersistedState();

function changed(
  state: WatchlistState,
  patch: Partial<PersistedState>,
): Partial<WatchlistState> {
  return { ...patch, revision: Math.max(Date.now(), state.revision + 1) };
}

export const useWatchlistStore = create<WatchlistState>((set, get) => ({
  ...initial,
  createWatchlist: (name) => {
    const clean = name.trim();
    if (!clean) return;
    const now = Date.now();
    const list: Watchlist = {
      id: crypto.randomUUID(),
      name: clean,
      stocks: [],
      createdAt: now,
      updatedAt: now,
    };
    set((s) =>
      changed(s, {
        watchlists: [...s.watchlists, list],
        activeWatchlistId: list.id,
      }),
    );
  },
  renameWatchlist: (id, name) => {
    const clean = name.trim();
    if (!clean) return;
    set((s) =>
      changed(s, {
        watchlists: s.watchlists.map((w) =>
          w.id === id ? { ...w, name: clean, updatedAt: Date.now() } : w,
        ),
      }),
    );
  },
  deleteWatchlist: (id) => {
    const current = get();
    if (current.watchlists.length <= 1) return;
    const remaining = current.watchlists.filter((w) => w.id !== id);
    const activeWatchlistId =
      current.activeWatchlistId === id
        ? remaining[0].id
        : current.activeWatchlistId;
    set((s) => changed(s, { watchlists: remaining, activeWatchlistId }));
  },
  addStock: (id, symbol) => {
    if (!STOCK_BY_SYMBOL[symbol]) return;
    set((s) =>
      changed(s, {
        watchlists: s.watchlists.map((w) =>
          w.id === id && !w.stocks.includes(symbol)
            ? { ...w, stocks: [...w.stocks, symbol], updatedAt: Date.now() }
            : w,
        ),
      }),
    );
  },
  removeStock: (id, symbol) =>
    set((s) =>
      changed(s, {
        watchlists: s.watchlists.map((w) =>
          w.id === id
            ? {
                ...w,
                stocks: w.stocks.filter((stock) => stock !== symbol),
                updatedAt: Date.now(),
              }
            : w,
        ),
      }),
    ),
  reorderStocks: (id, activeSymbol, overSymbol) =>
    set((s) => {
      const list = s.watchlists.find((w) => w.id === id);
      if (!list || activeSymbol === overSymbol) return {};
      const from = list.stocks.indexOf(activeSymbol);
      const to = list.stocks.indexOf(overSymbol);
      if (from < 0 || to < 0) return {};
      const stocks = [...list.stocks];
      stocks.splice(to, 0, ...stocks.splice(from, 1));
      return changed(s, {
        watchlists: s.watchlists.map((w) =>
          w.id === id ? { ...w, stocks, updatedAt: Date.now() } : w,
        ),
      });
    }),
  setActiveWatchlist: (id) => {
    if (get().watchlists.some((w) => w.id === id)) {
      set((s) => changed(s, { activeWatchlistId: id }));
    }
  },
  replaceFromRemote: (remote) =>
    set((s) => (remote.revision > s.revision ? { ...remote } : {})),
}));

export { STORAGE_KEY };
