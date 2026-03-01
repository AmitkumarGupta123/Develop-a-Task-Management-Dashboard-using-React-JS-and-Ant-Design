import React, { useState } from "react";
import { Button } from "antd";
import TaskTable from "../Task/TaskTable";
import TaskModal from "../Task/TaskModal";

function Tasks() {

  const [tasks, setTasks] = useState([]);
  const [open, setOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  // Open Add Modal
  const handleAdd = () => {
    setEditingTask(null);
    setOpen(true);
  };

  // Submit (Add / Edit)
  const handleSubmit = (values) => {

    const formattedValues = {
      ...values,
      dueDate: values.dueDate
        ? values.dueDate.format("DD-MM-YYYY")
        : "",
    };

    if (editingTask) {
      setTasks(
        tasks.map((task) =>
          task.id === editingTask.id
            ? { ...editingTask, ...formattedValues }
            : task
        )
      );
    } else {
      setTasks([
        ...tasks,
        { id: Date.now(), ...formattedValues }
      ]);
    }

    setOpen(false);
  };

  // Delete
  const handleDelete = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // Edit
  const handleEdit = (task) => {
    setEditingTask(task);
    setOpen(true);
  };

  return (
    <>
      <Button
        type="primary"
        onClick={handleAdd}
        style={{ marginBottom: 20 }}
      >
        Add Task
      </Button>

      <TaskTable
        tasks={tasks}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <TaskModal
        open={open}
        onCancel={() => setOpen(false)}
        onSubmit={handleSubmit}
        editingTask={editingTask}
      />
    </>
  );
}

export default Tasks;