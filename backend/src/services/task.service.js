// src/services/task.service.js
import { TaskRepo } from "../repositories/task.repo.js";
import dayjs from "dayjs";

/**
 * Helper: get correct date ranges
 */
function getDateRange(rangeType, start, end) {
  const today = dayjs();

  if (start && end) {
    return { startDate: dayjs(start).format("YYYY-MM-DD"), endDate: dayjs(end).format("YYYY-MM-DD") };
  }

  switch (rangeType) {
    case "weekly":
      return {
        startDate: today.startOf("week").format("YYYY-MM-DD"),
        endDate: today.endOf("week").format("YYYY-MM-DD"),
      };
    case "monthly":
      return {
        startDate: today.startOf("month").format("YYYY-MM-DD"),
        endDate: today.endOf("month").format("YYYY-MM-DD"),
      };
    case "daily":
    default:
      return {
        startDate: today.format("YYYY-MM-DD"),
        endDate: today.format("YYYY-MM-DD"),
      };
  }
}

export const TaskService = {
  async createTask(userId, data) {
    console.log("🟢 [TaskService] Creating task:", data);
    return await TaskRepo.createTask({ userId, ...data });
  },

  async getTasksForDate(userId, date) {
    return await TaskRepo.getTasksByDate(userId, date);
  },

  async getTasksForRange(userId, startDate, endDate) {
    return await TaskRepo.getTasksByRange(userId, startDate, endDate);
  },

  async getTasksByRangeType(userId, rangeType, start, end) {
    const { startDate, endDate } = getDateRange(rangeType, start, end);
    return await TaskRepo.getTasksByRange(userId, startDate, endDate);
  },

  async updateTask(userId, taskId, data) {
    const existing = await TaskRepo.getTaskById(taskId, userId);
    if (!existing) throw { status: 404, message: "Task not found" };

    const updated = await TaskRepo.updateTask({
      id: taskId,
      userId,
      title: data.title ?? existing.title,
      description: data.description ?? existing.description,
      category: data.category ?? existing.category,
      assigned_hours: data.assigned_hours ?? existing.assigned_hours,
      due_date: data.due_date ?? existing.due_date,
      is_completed: data.is_completed ?? existing.is_completed,
    });
    return updated;
  },

  async deleteTask(userId, taskId) {
    const deleted = await TaskRepo.deleteTask(taskId, userId);
    if (!deleted) throw { status: 404, message: "Task not found or unauthorized" };
    return deleted;
  },

  async toggleComplete(userId, taskId, is_completed) {
    const updated = await TaskRepo.toggleComplete(taskId, userId, !!is_completed);
    if (!updated) throw { status: 404, message: "Task not found" };
    return updated;
  },

  async getCategoryTasks(userId, category, rangeType = "daily", start, end) {
    const { startDate, endDate } = getDateRange(rangeType, start, end);
    const tasks = await TaskRepo.getTasksByCategoryRange(userId, category, startDate, endDate);
    const total_hours = await TaskRepo.getCategoryTotalHours(userId, category, startDate, endDate);
    return { category, range: rangeType, total_hours, tasks };
  },

  async getSummary(userId, rangeType = "daily", start, end) {
    const { startDate, endDate } = getDateRange(rangeType, start, end);
    const summary = await TaskRepo.getSummaryByCategory(userId, startDate, endDate);
    return { range: rangeType, startDate, endDate, summary };
  },

  async getTrends(userId, rangeType = "weekly", start, end) {
    const { startDate, endDate } = getDateRange(rangeType, start, end);
    const trends = await TaskRepo.getTrends(userId, startDate, endDate);
    return { startDate, endDate, trends };
  },
};
