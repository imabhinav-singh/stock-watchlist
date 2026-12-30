import { useState } from "react";
import { Button, Input, Modal, Space, Typography } from "antd";
import { Check, Plus, Search } from "lucide-react";
import { STOCKS } from "../../../constants/stocks";
import { StyledInstrumentIdentity } from "../styles";
import {
  DialogFooter,
  PickerItem,
  PickerList,
} from "./styles";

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
        <Space direction="vertical" size={0}>
          <Typography.Text type="secondary">INSTRUMENTS</Typography.Text>
          <Typography.Title level={4}>Add stocks</Typography.Title>
        </Space>
      }
    >
      <Input
        prefix={<Search size={17} />}
        aria-label="Search stocks"
        autoFocus
        placeholder="Search by symbol or company"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <PickerList>
        {filtered.map((stock) => {
          const added = existing.includes(stock.symbol);
          return (
            <PickerItem key={stock.symbol}>
              <StyledInstrumentIdentity>
                <Typography.Text strong>{stock.symbol}</Typography.Text>
                <Typography.Text type="secondary">{stock.name}</Typography.Text>
              </StyledInstrumentIdentity>
              <Button
                type={added ? "default" : "primary"}
                disabled={added}
                icon={added ? <Check size={14} /> : <Plus size={14} />}
                onClick={() => onAdd(stock.symbol)}
              >
                {added ? "Added" : "Add"}
              </Button>
            </PickerItem>
          );
        })}
        {filtered.length === 0 && (
          <Typography.Paragraph type="secondary">
            No matching stocks found.
          </Typography.Paragraph>
        )}
      </PickerList>
      <DialogFooter>
        <Typography.Text type="secondary">
          {existing.length} stocks in this watchlist
        </Typography.Text>
        <Button type="default" onClick={onClose}>
          Done
        </Button>
      </DialogFooter>
    </Modal>
  );
};

export default StockPicker;
