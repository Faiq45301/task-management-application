// src/repositories/task.repo.js
import pool from "../config/db.js";

export const TaskRepo = {
  async createTask({ userId, title, description, category, assigned_hours, due_date }) {
    const q = `
      INSERT INTO tasks (user_id, title, description, category, assigned_hours, due_date)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING id, user_id, title, description, category, assigned_hours, is_completed, due_date, created_at, updated_at
    `;
    console.log(" [TaskRepo] Creating task:", { userId, title, due_date, category });
    const { rows } = await pool.query(q, [
      userId,
      title,
      description || null,
      category || "work",
      Number(assigned_hours) || 0,
      due_date,
    ]);
    return rows[0];
  },

  async getTasksByDate(userId, date) {
    console.log("[TaskRepo] Fetching tasks for date:", date);
    const q = `SELECT * FROM tasks WHERE user_id=$1 AND due_date=$2 ORDER BY due_date DESC, created_at DESC`;
    const { rows } = await pool.query(q, [userId, date]);
    return rows;
  },

  async getTasksByRange(userId, startDate, endDate) {
    console.log("[TaskRepo] Fetching tasks range:", { startDate, endDate });
    const q = `
      SELECT * FROM tasks
      WHERE user_id=$1
        AND due_date BETWEEN $2 AND $3
      ORDER BY due_date DESC, created_at DESC
    `;
    const { rows } = await pool.query(q, [userId, startDate, endDate]);
    return rows;
  },

  async getTaskById(taskId, userId) {
    const q = `SELECT * FROM tasks WHERE id=$1 AND user_id=$2`;
    const { rows } = await pool.query(q, [taskId, userId]);
    return rows[0] ?? null;
  },

  async updateTask({ id, userId, title, description, category, assigned_hours, due_date, is_completed }) {
    console.log(" [TaskRepo] Updating task:", { id, userId });
    const q = `
      UPDATE tasks SET
        title=$1,
        description=$2,
        category=$3,
        assigned_hours=$4,
        due_date=$5,
        is_completed=$6,
        updated_at=now()
      WHERE id=$7 AND user_id=$8
      RETURNING *
    `;
    const { rows } = await pool.query(q, [
      title,
      description,
      category,
      Number(assigned_hours),
      due_date,
      is_completed,
      id,
      userId,
    ]);
    return rows[0] ?? null;
  },

  async deleteTask(id, userId) {
    console.log("🗑️ [TaskRepo] Deleting task:", { id, userId });
    const q = `DELETE FROM tasks WHERE id=$1 AND user_id=$2 RETURNING id`;
    const { rows } = await pool.query(q, [id, userId]);
    return rows[0] ?? null;
  },

  async toggleComplete(id, userId, is_completed) {
    console.log("[TaskRepo] Toggling complete:", { id, is_completed });
    const q = `UPDATE tasks SET is_completed=$1, updated_at=now() WHERE id=$2 AND user_id=$3 RETURNING *`;
    const { rows } = await pool.query(q, [is_completed, id, userId]);
    return rows[0] ?? null;
  },

  async getTasksByCategoryRange(userId, category, startDate, endDate) {
    const q = `
      SELECT * FROM tasks
      WHERE user_id=$1 AND category=$2 AND due_date BETWEEN $3 AND $4
      ORDER BY due_date DESC, created_at DESC
    `;
    const { rows } = await pool.query(q, [userId, category, startDate, endDate]);
    return rows;
  },

  async getCategoryTotalHours(userId, category, startDate, endDate) {
    const q = `
      SELECT COALESCE(SUM(assigned_hours),0)::float AS total_hours
      FROM tasks
      WHERE user_id=$1 AND category=$2 AND due_date BETWEEN $3 AND $4
    `;
    const { rows } = await pool.query(q, [userId, category, startDate, endDate]);
    return rows[0]?.total_hours ?? 0;
  },

  async getSummaryByCategory(userId, startDate, endDate) {
    const q = `
      SELECT category, COALESCE(SUM(assigned_hours),0)::float AS total_hours
      FROM tasks
      WHERE user_id=$1 AND due_date BETWEEN $2 AND $3
      GROUP BY category
      ORDER BY category ASC
    `;
    const { rows } = await pool.query(q, [userId, startDate, endDate]);
    return rows;
  },

  async getTrends(userId, startDate, endDate) {
    const q = `
      SELECT due_date::date AS date, COALESCE(SUM(assigned_hours),0)::float AS total_hours
      FROM tasks
      WHERE user_id=$1 AND due_date BETWEEN $2 AND $3
      GROUP BY due_date::date
      ORDER BY date ASC
    `;
    const { rows } = await pool.query(q, [userId, startDate, endDate]);
    return rows;
  },
};
