import { Modal } from "antd";
import { PrimaryButton, SecondaryButton } from "../../styles/controls";
import { useState } from "react";
import { theme } from "../../styles/theme";

const CreateWatchlistModal = ({
  open,
  onClose,
  onCreate,
}: {
  open: boolean;
  onClose: () => void;
  onCreate: (name: string) => void;
}) => {
  const [newListName, setNewListName] = useState("");

  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={null}
      centered
      width={420}
      getContainer={false}
      title={
        <div className="dialog-heading">
          <div>
            <span className="eyebrow">WORKSPACE</span>
            <h2 id="new-list-title">Create watchlist</h2>
          </div>
        </div>
      }
      styles={{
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
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onCreate(newListName);
          setNewListName("");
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
          <SecondaryButton
            type="button"
            className="secondary-button"
            onClick={onClose}
          >
            Cancel
          </SecondaryButton>
          <PrimaryButton
            type="submit"
            className="primary-button"
            disabled={!newListName.trim()}
          >
            Create watchlist
          </PrimaryButton>
        </div>
      </form>
    </Modal>
  );
};

export default CreateWatchlistModal;
