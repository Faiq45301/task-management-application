// src/controllers/tasks.controller.js
import { TaskService } from "../services/task.service.js";

const log = (label, data = null) => {
  const time = new Date().toISOString();
  console.log(`🕒 [${time}] [TaskController] ${label}`, data ? JSON.stringify(data, null, 2) : "");
};

export const TaskController = {
  // ✅ CREATE
  async create(req, res, next) {
    try {
      log("Incoming task create request body:", req.body);
      const userId = req.user?.id;
      if (!userId) {
        log("❌ Missing user ID in request");
        return res.status(401).json({ error: "Unauthorized: no user ID found" });
      }

      const payload = req.body;
      const task = await TaskService.createTask(userId, payload);
      log("✅ Task created successfully:", task);
      res.status(201).json({ task });
    } catch (err) {
      log("❌ Error creating task:", { message: err.message, stack: err.stack });
      next(err);
    }
  },

  // ✅ GET BY DATE
  async getByDate(req, res, next) {
    try {
      const userId = req.user.id;
      const { date } = req.query;
      if (!date) return res.status(400).json({ error: "date query param required" });

      log(`Fetching tasks for user ${userId} on date: ${date}`);
      const tasks = await TaskService.getTasksForDate(userId, date);
      log("✅ Tasks fetched by date:", { count: tasks.length });
      res.json({ tasks });
    } catch (err) {
      log("❌ Error in getByDate:", { message: err.message });
      next(err);
    }
  },

  // ✅ GET RANGE
  async getRange(req, res, next) {
    try {
      const userId = req.user.id;
      const { start, end } = req.query;
      if (!start || !end) return res.status(400).json({ error: "start and end required" });

      log(`Fetching range tasks for user ${userId}`, { start, end });
      const tasks = await TaskService.getTasksForRange(userId, start, end);
      log("✅ Range tasks fetched:", { count: tasks.length });
      res.json({ tasks });
    } catch (err) {
      log("❌ Error in getRange:", { message: err.message });
      next(err);
    }
  },

  // ✅ WEEKLY / MONTHLY
  async getWeekly(req, res, next) {
    try {
      const userId = req.user.id;
      log(`Fetching weekly tasks for user ${userId}`);
      const tasks = await TaskService.getTasksByRangeType(userId, "weekly");
      log("✅ Weekly tasks:", { count: tasks.length });
      res.json({ tasks });
    } catch (err) {
      log("❌ Error in getWeekly:", { message: err.message });
      next(err);
    }
  },

  async getMonthly(req, res, next) {
    try {
      const userId = req.user.id;
      log(`Fetching monthly tasks for user ${userId}`);
      const tasks = await TaskService.getTasksByRangeType(userId, "monthly");
      log("✅ Monthly tasks:", { count: tasks.length });
      res.json({ tasks });
    } catch (err) {
      log("❌ Error in getMonthly:", { message: err.message });
      next(err);
    }
  },

  // ✅ UPDATE
  async update(req, res, next) {
    try {
      const userId = req.user.id;
      const taskId = req.params.id;
      log(`Updating task ${taskId} for user ${userId}`, req.body);
      const updated = await TaskService.updateTask(userId, taskId, req.body);
      log("✅ Task updated:", updated);
      res.json({ task: updated });
    } catch (err) {
      log("❌ Error updating task:", { message: err.message });
      next(err);
    }
  },

  // ✅ DELETE
  async remove(req, res, next) {
    try {
      const userId = req.user.id;
      const taskId = req.params.id;
      log(`Deleting task ${taskId} for user ${userId}`);
      await TaskService.deleteTask(userId, taskId);
      log("✅ Task deleted successfully");
      res.json({ message: "Task deleted" });
    } catch (err) {
      log("❌ Error deleting task:", { message: err.message });
      next(err);
    }
  },

  // ✅ TOGGLE COMPLETION
  async toggleComplete(req, res, next) {
    try {
      const userId = req.user.id;
      const taskId = req.params.id;
      const { is_completed } = req.body;
      log(`Toggling completion for task ${taskId} by user ${userId}:`, { is_completed });
      const updated = await TaskService.toggleComplete(userId, taskId, is_completed);
      log("✅ Task completion toggled:", updated);
      res.json({ task: updated });
    } catch (err) {
      log("❌ Error toggling complete:", { message: err.message });
      next(err);
    }
  },

  // ✅ CATEGORY
  async getCategory(req, res, next) {
    try {
      const userId = req.user.id;
      const { category } = req.params;
      const { range = "daily", start, end } = req.query;
      log(`Fetching category ${category} tasks for user ${userId}`, { range, start, end });
      const data = await TaskService.getCategoryTasks(userId, category, range, start, end);
      log("✅ Category tasks fetched:", { count: data?.tasks?.length || 0 });
      res.json(data);
    } catch (err) {
      log("❌ Error fetching category:", { message: err.message });
      next(err);
    }
  },

  // ✅ SUMMARY
  async getSummary(req, res, next) {
    try {
      const userId = req.user.id;
      const { range = "daily", start, end } = req.query;
      log(`Fetching summary for user ${userId}`, { range, start, end });
      const data = await TaskService.getSummary(userId, range, start, end);
      log("✅ Summary data returned:", data);
      res.json(data);
    } catch (err) {
      log("❌ Error in getSummary:", { message: err.message });
      next(err);
    }
  },

  // ✅ TRENDS
  async getTrends(req, res, next) {
    try {
      const userId = req.user.id;
      const { range = "weekly", start, end } = req.query;
      log(`Fetching trends for user ${userId}`, { range, start, end });
      const data = await TaskService.getTrends(userId, range, start, end);
      log("✅ Trends returned:", data);
      res.json(data);
    } catch (err) {
      log("❌ Error in getTrends:", { message: err.message });
      next(err);
    }
  },

  // ✅ ALL
  async getAll(req, res, next) {
    try {
      const userId = req.user.id;
      log(`Fetching ALL tasks for user ${userId}`);
      const tasks = await TaskService.getTasksForRange(userId, "1970-01-01", "9999-12-31");
      log("✅ Total tasks returned:", { count: tasks.length });
      res.json({ tasks });
    } catch (err) {
      log("❌ Error in getAll:", { message: err.message });
      next(err);
    }
  }
};
