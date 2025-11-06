import React from "react";
import "./TaskItem.css";

export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className={`task-item ${task.completed ? "completed" : ""}`}>
      <div className="task-info">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={onToggle}
          className="task-checkbox"
        />
        <div>
          <h4 className="task-title">{task.title}</h4>
          {task.description && <p className="task-desc">{task.description}</p>}
          <small className="task-date">
            {new Date(task.task_date).toLocaleDateString()} | {task.assigned_hours} hrs
          </small>
        </div>
      </div>

      <button className="task-delete" onClick={onDelete}>🗑</button>
    </li>
  );
}
