import { useState } from "react";
import { Check, Plus, Search, X } from "lucide-react";
import { STOCKS } from "../constants/stocks";
import { SecondaryButton, IconButton } from "../styles/controls";

interface Props {
  existing: string[];
  onAdd: (symbol: string) => void;
  onClose: () => void;
}

export function StockPicker({ existing, onAdd, onClose }: Props) {
  const [query, setQuery] = useState("");
  const filtered = STOCKS.filter((stock) =>
    `${stock.symbol} ${stock.name}`.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="dialog stock-picker" role="dialog" aria-modal="true" aria-labelledby="picker-title">
        <div className="dialog-heading">
          <div>
            <span className="eyebrow">INSTRUMENTS</span>
            <h2 id="picker-title">Add stocks</h2>
          </div>
          <IconButton className="icon-button" onClick={onClose} aria-label="Close stock picker"><X /></IconButton>
        </div>
        <label className="search-box">
          <Search size={17} />
          <input autoFocus placeholder="Search by symbol or company" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
        <div className="picker-list">
          {filtered.map((stock) => {
            const added = existing.includes(stock.symbol);
            return (
              <div className="picker-item" key={stock.symbol}>
                <div className="stock-identity">
                  <strong>{stock.symbol}</strong>
                  <span>{stock.name}</span>
                </div>
                <button className={`small-button ${added ? "added" : "primary"}`} disabled={added} onClick={() => onAdd(stock.symbol)}>
                  {added ? <><Check size={14} /> Added</> : <><Plus size={14} /> Add</>}
                </button>
              </div>
            );
          })}
          {filtered.length === 0 && <p className="muted centered">No matching stocks found.</p>}
        </div>
        <div className="dialog-footer"><span>{existing.length} stocks in this watchlist</span><SecondaryButton className="secondary-button" onClick={onClose}>Done</SecondaryButton></div>
      </section>
    </div>
  );
}
