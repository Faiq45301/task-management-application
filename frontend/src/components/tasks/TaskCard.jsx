import React from "react";
import "./TaskCard.css";

export default function TaskCard({
  category,
  color,
  totalHours,
  completedHours,
  onClick
}) {
  const progress = totalHours > 0 ? (completedHours / totalHours) * 100 : 0;

  return (
    <div
      className="task-card"
      style={{ backgroundColor: color }}
      onClick={onClick}
    >
      <div className="task-card-content">
        <div className="task-card-header">
          <h3 className="task-card-title">{category}</h3>
        </div>
        <div className="task-card-body">
          <p className="task-hours">
            {completedHours} / {totalHours} hrs
          </p>
          <div className="task-progress-bar">
            <div
              className="task-progress-fill"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
}
