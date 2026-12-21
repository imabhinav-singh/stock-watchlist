import { useWatchlistStore } from "../store/watchlistStore";

const useWatchlistActions = () => {
  const createWatchlist = useWatchlistStore((s) => s.createWatchlist);
  const renameWatchlist = useWatchlistStore((s) => s.renameWatchlist);
  const deleteWatchlist = useWatchlistStore((s) => s.deleteWatchlist);
  const addStock = useWatchlistStore((s) => s.addStock);
  const removeStock = useWatchlistStore((s) => s.removeStock);
  const reorderStocks = useWatchlistStore((s) => s.reorderStocks);
  const setActiveWatchlist = useWatchlistStore((s) => s.setActiveWatchlist);
  const replaceFromRemote = useWatchlistStore((s) => s.replaceFromRemote);

  return {
    createWatchlist,
    renameWatchlist,
    deleteWatchlist,
    addStock,
    removeStock,
    reorderStocks,
    setActiveWatchlist,
    replaceFromRemote,
  };
};

export default useWatchlistActions;
