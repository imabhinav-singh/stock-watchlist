import { useState } from "react";
import { Modal } from "antd";
import { Check, Plus, Search } from "lucide-react";
import { STOCKS } from "../../constants/stocks";
import { SecondaryButton } from "../../styles/controls";
import { theme } from "../../styles/theme";
import { StyledInstrumentIdentity } from "../Watchlist/styles";
import {
  DialogFooter,
  DialogHeading,
  PickerAddButton,
  PickerEmpty,
  PickerItem,
  PickerList,
  SearchField,
} from "./styles";
import { Eyebrow } from "../styles";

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
        <DialogHeading>
          <div>
            <Eyebrow>INSTRUMENTS</Eyebrow>
            <h2 id="picker-title">Add stocks</h2>
          </div>
        </DialogHeading>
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
      <SearchField>
        <Search size={17} />
        <input
          autoFocus
          placeholder="Search by symbol or company"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </SearchField>
      <PickerList>
        {filtered.map((stock) => {
          const added = existing.includes(stock.symbol);
          return (
            <PickerItem key={stock.symbol}>
              <StyledInstrumentIdentity>
                <strong>{stock.symbol}</strong>
                <span>{stock.name}</span>
              </StyledInstrumentIdentity>
              <PickerAddButton
                $added={added}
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
              </PickerAddButton>
            </PickerItem>
          );
        })}
        {filtered.length === 0 && (
          <PickerEmpty>No matching stocks found.</PickerEmpty>
        )}
      </PickerList>
      <DialogFooter>
        <span>{existing.length} stocks in this watchlist</span>
        <SecondaryButton onClick={onClose}>Done</SecondaryButton>
      </DialogFooter>
    </Modal>
  );
};

export default StockPicker;
