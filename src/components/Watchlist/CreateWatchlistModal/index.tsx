import { Button, Form, Input, Modal, Space, Typography } from "antd";
import { useState } from "react";
import { DialogActions, Eyebrow } from "../../styles";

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
        <Space direction="vertical" size={0}>
          <Eyebrow>WORKSPACE</Eyebrow>
          <Typography.Title level={4}>Create watchlist</Typography.Title>
        </Space>
      }
    >
      <Form
        layout="vertical"
        onFinish={() => {
          onCreate(newListName);
          setNewListName("");
        }}
      >
        <Form.Item label="Watchlist name">
          <Input
            id="watchlist-name"
            autoFocus
            maxLength={40}
            placeholder="e.g. Long-term picks"
            value={newListName}
            onChange={(e) => setNewListName(e.target.value)}
          />
        </Form.Item>
        <DialogActions>
          <Button type="default" htmlType="button" onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="primary"
            disabled={!newListName.trim()}
            htmlType="submit"
          >
            Create watchlist
          </Button>
        </DialogActions>
      </Form>
    </Modal>
  );
};

export default CreateWatchlistModal;
