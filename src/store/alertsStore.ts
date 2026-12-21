import { create } from "zustand";
import type { AlertToast, PriceAlert, AlertDirection } from "../types";
import { STOCK_BY_SYMBOL } from "../constants/stocks";
import { useMarketStore } from "./marketStore";

export const ALERTS_STORAGE_KEY = "marketdesk:price-alerts:v1";

function createAlertId(): string {
  return typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
    ? crypto.randomUUID()
    : `alert-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

interface AlertsState {
  alerts: PriceAlert[];
  notifications: AlertToast[];
  addAlert: (
    symbol: string,
    targetPricePaise: number,
    direction: AlertDirection,
  ) => PriceAlert | null;
  deleteAlert: (id: string) => void;
  dismissNotification: (id: string) => void;
  evaluateCrossing: (
    symbol: string,
    previousPricePaise: number,
    nextPricePaise: number,
  ) => void;
}

function readAlerts(): PriceAlert[] {
  try {
    const raw = localStorage.getItem(ALERTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is PriceAlert =>
      Boolean(
        item &&
        typeof item.id === "string" &&
        typeof item.symbol === "string" &&
        STOCK_BY_SYMBOL[item.symbol] &&
        Number.isSafeInteger(item.targetPricePaise) &&
        item.targetPricePaise > 0 &&
        (item.direction === "above" || item.direction === "below") &&
        (item.status === "active" || item.status === "triggered") &&
        typeof item.createdAt === "number" &&
        (item.status !== "triggered" ||
          (typeof item.triggeredAt === "number" &&
            Number.isSafeInteger(item.triggeredPricePaise))),
      ),
    );
  } catch {
    return [];
  }
}

export const useAlertsStore = create<AlertsState>((set, get) => ({
  alerts: readAlerts(),
  // Notifications are deliberately session-only. Persisted triggered status
  // prevents a toast from being replayed after a reload.
  notifications: [],
  addAlert: (symbol, targetPricePaise, direction) => {
    if (
      !STOCK_BY_SYMBOL[symbol] ||
      !Number.isSafeInteger(targetPricePaise) ||
      targetPricePaise <= 0
    )
      return null;
    const alert: PriceAlert = {
      id: createAlertId(),
      symbol,
      targetPricePaise,
      direction,
      status: "active",
      createdAt: Date.now(),
    };
    set((state) => ({ alerts: [alert, ...state.alerts] }));
    return alert;
  },
  deleteAlert: (id) =>
    set((state) => ({
      alerts: state.alerts.filter((alert) => alert.id !== id),
      notifications: state.notifications.filter(
        (notification) => notification.alertId !== id,
      ),
    })),
  dismissNotification: (id) =>
    set((state) => ({
      notifications: state.notifications.filter(
        (notification) => notification.id !== id,
      ),
    })),
  evaluateCrossing: (symbol, previousPricePaise, nextPricePaise) => {
    if (previousPricePaise === nextPricePaise) return;
    const crossed: PriceAlert[] = [];
    const now = Date.now();
    const nextAlerts = get().alerts.map((alert) => {
      if (alert.status !== "active" || alert.symbol !== symbol) return alert;
      const crossedAbove =
        alert.direction === "above" &&
        nextPricePaise > previousPricePaise &&
        previousPricePaise <= alert.targetPricePaise &&
        nextPricePaise >= alert.targetPricePaise;
      const crossedBelow =
        alert.direction === "below" &&
        nextPricePaise < previousPricePaise &&
        previousPricePaise >= alert.targetPricePaise &&
        nextPricePaise <= alert.targetPricePaise;
      if (!crossedAbove && !crossedBelow) return alert;
      const triggered = {
        ...alert,
        status: "triggered" as const,
        triggeredAt: now,
        triggeredPricePaise: nextPricePaise,
      };
      crossed.push(triggered);
      return triggered;
    });
    if (!crossed.length) return;
    set((state) => ({
      alerts: nextAlerts,
      notifications: [
        ...state.notifications,
        ...crossed.map((alert) => ({
          id: `${alert.id}:${now}`,
          alertId: alert.id,
          symbol: alert.symbol,
          direction: alert.direction,
          targetPricePaise: alert.targetPricePaise,
          triggeredPricePaise: nextPricePaise,
        })),
      ],
    }));
  },
}));

export function startPriceAlerts(): () => void {
  const persist = () => {
    try {
      localStorage.setItem(
        ALERTS_STORAGE_KEY,
        JSON.stringify(useAlertsStore.getState().alerts),
      );
    } catch {
      /* Alerts remain available for the current session. */
    }
  };
  const unsubscribeAlerts = useAlertsStore.subscribe(persist);
  try {
    if (localStorage.getItem(ALERTS_STORAGE_KEY) === null) persist();
  } catch {
    /* Storage is optional. */
  }

  // Evaluate only actual quote changes from the shared market feed. Comparing
  // previous and next LTPs makes this a crossing detector, not a level poll.
  const unsubscribeMarket = useMarketStore.subscribe((state, previousState) => {
    for (const [symbol, quote] of Object.entries(state.quotes)) {
      const previousQuote = previousState.quotes[symbol];
      if (previousQuote && quote !== previousQuote) {
        useAlertsStore
          .getState()
          .evaluateCrossing(symbol, previousQuote.lastPrice, quote.lastPrice);
      }
    }
  });
  return () => {
    unsubscribeMarket();
    unsubscribeAlerts();
  };
}
