import React, { useEffect } from "react";
import { Modal, Form, Input, DatePicker, Select } from "antd";
import dayjs from "dayjs";

function TaskModal({ open, onCancel, onSubmit, editingTask }) {
  const [form] = Form.useForm();

  useEffect(() => {
    if (editingTask) {
      form.setFieldsValue({
        ...editingTask,
        dueDate: editingTask.dueDate
          ? dayjs(editingTask.dueDate, "DD-MM-YYYY")
          : null,
      });
    } else {
      form.resetFields();
    }
  }, [editingTask, form]);

  return (
    <Modal
      open={open}
      title={editingTask ? "Edit Task" : "Add Task"}
      onCancel={onCancel}
      onOk={() => form.submit()}
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={onSubmit}
      >
        <Form.Item
          name="name"
          label="Task Name"
          rules={[{ required: true }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="description"
          label="Description"
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="status"
          label="Status"
        >
          <Select>
            <Select.Option value="Pending">Pending</Select.Option>
            <Select.Option value="Completed">Completed</Select.Option>
          </Select>
        </Form.Item>

        <Form.Item
          name="dueDate"
          label="Due Date"
        >
          <DatePicker style={{ width: "100%" }} />
        </Form.Item>

      </Form>
    </Modal>
  );
}

export default TaskModal;