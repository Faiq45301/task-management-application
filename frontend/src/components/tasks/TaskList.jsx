import React from "react";
import "./TaskList.css";
import TaskItem from "./TaskItem";
import Button from "../ui/Button";

export default function TaskList({
  category,
  tasks,
  onBack,
  onToggle,
  onDelete
}) {
  return (
    <div className="task-list">
      <div className="task-list-header">
        <h2>{category} Tasks</h2>
        <Button variant="secondary" onClick={onBack}>← Back</Button>
      </div>

      {tasks.length === 0 ? (
        <p className="task-empty">No tasks found for this category.</p>
      ) : (
        <ul className="task-items">
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={() => onToggle(task.id)}
              onDelete={() => onDelete(task.id)}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
