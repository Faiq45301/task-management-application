// src/api/tasks.js
import apiClient from "./apiClient";

/**
 * Task API Service
 * All methods talk to backend `/tasks` endpoints
 */
export const TaskAPI = {
  // ➕ Create a new task
  create: async (data) => {
    const res = await apiClient.post("/tasks", data);
    return res.data;
  },

  // ✏️ Update an existing task
  update: async (id, data) => {
    const res = await apiClient.put(`/tasks/${id}`, data);
    return res.data;
  },

  // ❌ Delete a task
  remove: async (id) => {
    const res = await apiClient.delete(`/tasks/${id}`);
    return res.data;
  },

  // ✅ Toggle completion state
  toggleComplete: async (id) => {
    const res = await apiClient.patch(`/tasks/${id}/complete`);
    return res.data;
  },

  // 📅 Get tasks for a specific date (daily)
  getByDate: async (date) => {
    const res = await apiClient.get("/tasks", { params: { date } });
    return res.data;
  },

  // 📆 Get tasks for a custom date range
  getRange: async (start, end) => {
    const res = await apiClient.get("/tasks/range", { params: { start, end } });
    return res.data;
  },

  // 📅 Weekly tasks
  getWeekly: async () => {
    const res = await apiClient.get("/tasks/weekly");
    return res.data;
  },

  // 🗓️ Monthly tasks
  getMonthly: async () => {
    const res = await apiClient.get("/tasks/monthly");
    return res.data;
  },

  // 🏷️ Get tasks by category
  getByCategory: async (category) => {
    const res = await apiClient.get(`/tasks/category/${category}`);
    return res.data;
  },

  // 🏷️ Get category tasks by range (daily/weekly/monthly/custom)
  getCategoryRange: async (category, start, end) => {
    const res = await apiClient.get(`/tasks/category/${category}/range`, {
      params: { start, end },
    });
    return res.data;
  },

  // 📊 Get overall summary by date range (used for dashboard cards)
  getSummary: async (params = {}) => {
    const res = await apiClient.get("/tasks/summary", { params });
    return res.data;
  },

  // 📈 Get trends (optional: for analytics / graphs)
  getTrends: async () => {
    const res = await apiClient.get("/tasks/trends");
    return res.data;
  },
};
