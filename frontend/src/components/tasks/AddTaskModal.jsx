import React, { useState } from "react";
import Modal from "../ui/Modal";
import Input from "../ui/Input";
import Button from "../ui/Button";
import { TASK_CATEGORIES } from "../../utils/constants";
import { TaskAPI } from "../../api/tasks"; // ✅ fixed import
import "./AddTaskModal.css";

export default function AddTaskModal({ open, onClose, onAdded }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [hours, setHours] = useState("");
  const [category, setCategory] = useState("work");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !date || !hours) {
      setError("Title, Date, and Hours are required");
      return;
    }

    setLoading(true);
    setError("");

    try {
      await TaskAPI.create({
        title,
        description,
        task_date: date,
        assigned_hours: Number(hours),
        category,
      });
      onAdded(); // refresh task list
      onClose();

      // clear form
      setTitle("");
      setDescription("");
      setDate("");
      setHours("");
      setCategory("work");
    } catch (err) {
      setError(err.response?.data?.error || "Failed to create task");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose} title="Add New Task">
      <form className="add-task-form" onSubmit={handleSubmit}>
        <Input
          label="Task Title"
          value={title}
          onChange={setTitle}
          placeholder="Enter task title"
        />
        <Input
          label="Description"
          value={description}
          onChange={setDescription}
          placeholder="Optional"
        />
        <Input label="Date" type="date" value={date} onChange={setDate} />
        <Input
          label="Assigned Hours"
          type="number"
          value={hours}
          onChange={setHours}
          placeholder="e.g., 3"
        />

        <div className="category-select">
          <label>Category</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {TASK_CATEGORIES.map((c) => (
              <option key={c.key} value={c.key}>
                {c.label}
              </option>
            ))}
          </select>
        </div>

        {error && <p className="error-msg">{error}</p>}

        <Button type="submit" loading={loading} fullWidth>
          Add Task
        </Button>
      </form>
    </Modal>
  );
}
