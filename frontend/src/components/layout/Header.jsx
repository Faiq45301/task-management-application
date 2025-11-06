import React from "react";
import "./Header.css";
import { useTasks } from "../../contexts/TaskContext";

export default function Header({ onAddClick, onDateFilter }) {
  const { range } = useTasks();

  const title =
    range.charAt(0).toUpperCase() + range.slice(1) + " Overview";

  return (
    <header className="dashboard-header">
      <h1 className="dashboard-title">{title}</h1>

      <div className="dashboard-actions">
        <button className="add-btn" onClick={onAddClick}>
          + Add Task
        </button>
        <button className="filter-btn" onClick={onDateFilter}>
          📅 Date Filter
        </button>
      </div>
    </header>
  );
}
