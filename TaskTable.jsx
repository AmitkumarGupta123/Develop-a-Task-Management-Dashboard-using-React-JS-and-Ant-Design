import React from "react";
import { Table, Button } from "antd";

function TaskTable({ tasks, onEdit, onDelete }) {
  const columns = [
    { title: "Task Name", dataIndex: "name" },
    { title: "Description", dataIndex: "description" },
    { title: "Status", dataIndex: "status" },
    { title: "Due Date", dataIndex: "dueDate" },
    {
      title: "Actions",
      render: (_, record) => (
        <>
          <Button
            type="link"
            onClick={() => onEdit(record)}
          >
            Edit
          </Button>

          <Button
            type="link"
            danger
            onClick={() => onDelete(record.id)}
          >
            Delete
          </Button>
        </>
      ),
    },
  ];

  return (
    <Table
      columns={columns}
      dataSource={tasks}
      rowKey="id"
    />
  );
}

export default TaskTable;