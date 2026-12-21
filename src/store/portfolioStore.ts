import { create } from "zustand";
import type { Holding, PortfolioState, TicketSide, TradeOrder } from "../types";

export const PORTFOLIO_STORAGE_KEY = "marketdesk:portfolio:v1";
export const STARTING_BALANCE_PAISE = 100_000_000; // ₹10,00,000.00

function readPortfolio(): PortfolioState {
  const fallback: PortfolioState = {
    version: 1,
    balancePaise: STARTING_BALANCE_PAISE,
    holdings: {},
    orders: [],
  };
  try {
    const raw = localStorage.getItem(PORTFOLIO_STORAGE_KEY);
    if (!raw) return fallback;
    const value = JSON.parse(raw) as Partial<PortfolioState>;
    if (
      value.version !== 1 ||
      !Number.isSafeInteger(value.balancePaise) ||
      (value.balancePaise ?? -1) < 0
    )
      return fallback;
    const holdings: Record<string, Holding> = {};
    if (value.holdings && typeof value.holdings === "object") {
      for (const [symbol, item] of Object.entries(value.holdings)) {
        if (
          item &&
          Number.isSafeInteger(item.quantity) &&
          item.quantity > 0 &&
          Number.isSafeInteger(item.averagePricePaise) &&
          item.averagePricePaise >= 0
        ) {
          holdings[symbol] = {
            symbol,
            quantity: item.quantity,
            averagePricePaise: item.averagePricePaise,
          };
        }
      }
    }
    const orders = Array.isArray(value.orders)
      ? value.orders.filter((o): o is TradeOrder =>
          Boolean(
            o &&
            typeof o.id === "string" &&
            typeof o.symbol === "string" &&
            (o.side === "BUY" || o.side === "SELL") &&
            Number.isSafeInteger(o.quantity) &&
            o.quantity > 0 &&
            Number.isSafeInteger(o.pricePaise) &&
            Number.isSafeInteger(o.totalPaise) &&
            typeof o.createdAt === "number",
          ),
        )
      : [];
    return {
      version: 1,
      balancePaise: value.balancePaise || 0,
      holdings,
      orders,
    };
  } catch {
    return fallback;
  }
}

export type PlaceOrderResult =
  | { ok: true; order: TradeOrder }
  | { ok: false; error: string };
interface PortfolioStore extends PortfolioState {
  placeOrder: (
    symbol: string,
    side: TicketSide,
    quantity: number,
    pricePaise: number,
  ) => PlaceOrderResult;
}

export const usePortfolioStore = create<PortfolioStore>((set, get) => ({
  ...readPortfolio(),
  placeOrder: (symbol, side, quantity, pricePaise) => {
    if (!Number.isSafeInteger(quantity) || quantity <= 0)
      return {
        ok: false,
        error: "Enter a whole-number quantity greater than zero.",
      };
    if (!Number.isSafeInteger(pricePaise) || pricePaise <= 0)
      return {
        ok: false,
        error: "The live price is unavailable. Please try again.",
      };
    const state = get();
    const totalPaise = quantity * pricePaise;
    if (!Number.isSafeInteger(totalPaise))
      return { ok: false, error: "Order value is too large." };
    const currentHolding = state.holdings[symbol];
    if (side === "BUY" && totalPaise > state.balancePaise)
      return { ok: false, error: "Insufficient balance for this order." };
    if (
      side === "SELL" &&
      (!currentHolding || quantity > currentHolding.quantity)
    ) {
      return {
        ok: false,
        error: `You only hold ${currentHolding?.quantity ?? 0} ${symbol} shares.`,
      };
    }

    const order: TradeOrder = {
      id: crypto.randomUUID(),
      symbol,
      side,
      quantity,
      pricePaise,
      totalPaise,
      createdAt: Date.now(),
    };
    if (side === "BUY") {
      const oldQty = currentHolding?.quantity ?? 0;
      const newQty = oldQty + quantity;
      const oldCost = oldQty * (currentHolding?.averagePricePaise ?? 0);
      const averagePricePaise = Math.round((oldCost + totalPaise) / newQty);
      set({
        balancePaise: state.balancePaise - totalPaise,
        holdings: {
          ...state.holdings,
          [symbol]: { symbol, quantity: newQty, averagePricePaise },
        },
        orders: [order, ...state.orders],
      });
    } else {
      const remaining = (currentHolding?.quantity ?? 0) - quantity;
      const holdings = { ...state.holdings };
      if (remaining === 0) delete holdings[symbol];
      else holdings[symbol] = { ...currentHolding!, quantity: remaining };
      set({
        balancePaise: state.balancePaise + totalPaise,
        holdings,
        orders: [order, ...state.orders],
      });
    }
    return { ok: true, order };
  },
}));

export function startPortfolioPersistence(): () => void {
  const persist = () => {
    const { balancePaise, holdings, orders } = usePortfolioStore.getState();
    try {
      localStorage.setItem(
        PORTFOLIO_STORAGE_KEY,
        JSON.stringify({
          version: 1,
          balancePaise,
          holdings,
          orders,
        } satisfies PortfolioState),
      );
    } catch {
      /* Session remains usable if storage is unavailable. */
    }
  };
  const unsubscribe = usePortfolioStore.subscribe(persist);
  try {
    if (!localStorage.getItem(PORTFOLIO_STORAGE_KEY)) persist();
  } catch {
    /* Storage is optional. */
  }
  return unsubscribe;
}
