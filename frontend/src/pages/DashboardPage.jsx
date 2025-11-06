import React, { useEffect, useState } from "react";
import Sidebar from "../components/layout/Sidebar";
import Header from "../components/layout/Header";
import TaskCard from "../components/tasks/TaskCard";
import TaskList from "../components/tasks/TaskList";
import AddTaskModal from "../components/tasks/AddTaskModal";
import { useTasks } from "../contexts/TaskContext";
import { TASK_CATEGORIES } from "../utils/constants";
import "./DashboardPage.css";

export default function DashboardPage() {
  const {
    tasksSummary,
    fetchSummary,
    fetchTasks,
    tasks,
    loading,
    range,
  } = useTasks();

  const [viewCategory, setViewCategory] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
  if (!tasksSummary.length) {
    fetchSummary("daily");
  }
}, [fetchSummary, tasksSummary.length]);
;

  const handleCardClick = async (categoryKey) => {
    setViewCategory(categoryKey);
    await fetchTasks({ category: categoryKey });
  };

  const handleAddTask = () => {
    setShowModal(true);
  };

  const handleTaskAdded = async () => {
    // Refresh both views after adding new task
    await fetchSummary(range);
    if (viewCategory) await fetchTasks({ category: viewCategory });
  };

  return (
    <div className="dashboard-wrapper">
      <Sidebar />

      <main className="dashboard-main">
        <Header
          onAddClick={handleAddTask}
          onDateFilter={() => console.log("Date filter clicked")}
        />

        {loading && (
          <div className="dashboard-loading">Loading...</div>
        )}

        {!loading && !viewCategory && (
          <div className="task-grid">
            {TASK_CATEGORIES.map((cat) => {
              const summary = tasksSummary.find(
                (t) => t.category === cat.key
              ) || { total_hours: 0, completed_hours: 0 };

              return (
                <TaskCard
                  key={cat.key}
                  category={cat.label}
                  color={cat.color}
                  totalHours={summary.total_hours}
                  completedHours={summary.completed_hours}
                  onClick={() => handleCardClick(cat.key)}
                />
              );
            })}
          </div>
        )}

        {!loading && viewCategory && (
          <TaskList
            category={viewCategory}
            tasks={tasks}
            onBack={() => setViewCategory(null)}
            onToggle={(id) => console.log("Toggle task:", id)}
            onDelete={(id) => console.log("Delete task:", id)}
          />
        )}
      </main>

      <AddTaskModal
        open={showModal}
        onClose={() => setShowModal(false)}
        onAdded={handleTaskAdded}
      />
    </div>
  );
}
