import { useState } from "react";
import { Modal } from "antd";
import { Check, Plus, Search } from "lucide-react";
import { STOCKS } from "../constants/stocks";
import { SecondaryButton } from "../styles/controls";
import { theme } from "../styles/theme";

interface Props {
  existing: string[];
  onAdd: (symbol: string) => void;
  onClose: () => void;
}

const StockPicker = ({ existing, onAdd, onClose }: Props) => {
  const [query, setQuery] = useState("");
  const filtered = STOCKS.filter((stock) =>
    `${stock.symbol} ${stock.name}`.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <Modal
      open
      onCancel={onClose}
      footer={null}
      centered
      width={460}
      getContainer={false}
      title={
        <div className="dialog-heading">
          <div>
            <span className="eyebrow">INSTRUMENTS</span>
            <h2 id="picker-title">Add stocks</h2>
          </div>
        </div>
      }
      styles={{
        mask: { background: theme.color.overlay, backdropFilter: "blur(3px)" },
        container: {
          padding: 22,
          background: theme.color.surfaceRaised,
          border: `1px solid ${theme.color.borderStrong}`,
          borderRadius: 11,
          boxShadow: `0 25px 80px ${theme.color.shadowStrong}`,
        },
        header: {
          padding: 0,
          marginBottom: 20,
          background: "transparent",
        },
        body: { padding: 0 },
        close: { color: theme.color.textMuted },
      }}
    >
      <label className="search-box">
        <Search size={17} />
        <input
          autoFocus
          placeholder="Search by symbol or company"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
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
              <button
                className={`small-button ${added ? "added" : "primary"}`}
                disabled={added}
                onClick={() => onAdd(stock.symbol)}
              >
                {added ? (
                  <>
                    <Check size={14} /> Added
                  </>
                ) : (
                  <>
                    <Plus size={14} /> Add
                  </>
                )}
              </button>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <p className="muted centered">No matching stocks found.</p>
        )}
      </div>
      <div className="dialog-footer">
        <span>{existing.length} stocks in this watchlist</span>
        <SecondaryButton className="secondary-button" onClick={onClose}>
          Done
        </SecondaryButton>
      </div>
    </Modal>
  );
};

export default StockPicker;
