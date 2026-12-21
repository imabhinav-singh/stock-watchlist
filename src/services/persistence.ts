import { useWatchlistStore, STORAGE_KEY } from "../store/watchlistStore";
import type { PersistedState } from "../types";

const CHANNEL_NAME = "stock-watchlist-sync";
const tabId = crypto.randomUUID();
let channel: BroadcastChannel | null = null;
let unsubscribe: (() => void) | null = null;
let lastSeenRevision = -1;

function snapshot(): PersistedState {
  const state = useWatchlistStore.getState();
  return {
    version: 1,
    revision: state.revision,
    activeWatchlistId: state.activeWatchlistId,
    watchlists: state.watchlists,
  };
}

export function startPersistence(): () => void {
  if (unsubscribe) return stopPersistence;

  try {
    channel =
      "BroadcastChannel" in window ? new BroadcastChannel(CHANNEL_NAME) : null;
  } catch {
    channel = null;
  }

  unsubscribe = useWatchlistStore.subscribe((state) => {
    const data: PersistedState = {
      version: 1,
      revision: state.revision,
      activeWatchlistId: state.activeWatchlistId,
      watchlists: state.watchlists,
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // The app remains usable for this session if storage is blocked or full.
    }
    if (state.revision !== lastSeenRevision) {
      lastSeenRevision = state.revision;
      channel?.postMessage({ sourceTabId: tabId, state: data });
    }
  });

  if (channel) {
    channel.onmessage = (event: MessageEvent) => {
      const message = event.data as {
        sourceTabId?: string;
        state?: PersistedState;
      };
      if (message.sourceTabId !== tabId && message.state) {
        useWatchlistStore.getState().replaceFromRemote(message.state);
      }
    };
  }

  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY || !event.newValue) return;
    try {
      const remote = JSON.parse(event.newValue) as PersistedState;
      useWatchlistStore.getState().replaceFromRemote(remote);
    } catch {
      // Ignore malformed cross-tab payloads.
    }
  };
  window.addEventListener("storage", onStorage);

  // Seed storage on first run.
  try {
    if (!localStorage.getItem(STORAGE_KEY))
      localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot()));
  } catch {
    // Storage is optional.
  }

  return () => {
    unsubscribe?.();
    unsubscribe = null;
    window.removeEventListener("storage", onStorage);
    channel?.close();
    channel = null;
  };
}

export function stopPersistence(): void {
  unsubscribe?.();
  unsubscribe = null;
  channel?.close();
  channel = null;
}
