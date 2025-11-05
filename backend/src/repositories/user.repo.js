import pool from "../config/db.js";

export const UserRepo = {
  async create({ name, email, password_hash }) {
    const result = await pool.query(
      `INSERT INTO users (name, email, password_hash)
       VALUES ($1, $2, $3)
       RETURNING id, name, email, created_at`,
      [name, email, password_hash]
    );
    return result.rows[0];
  },

  async findByEmail(email) {
    const result = await pool.query(
      `SELECT * FROM users WHERE email = $1`,
      [email]
    );
    return result.rows[0] ?? null;
  },

  async findById(id) {
    const result = await pool.query(
      `SELECT id, name, email, created_at FROM users WHERE id = $1`,
      [id]
    );
    return result.rows[0] ?? null;
  },

  async updatePassword(userId, password_hash) {
    const result = await pool.query(
      `UPDATE users
       SET password_hash = $1
       WHERE id = $2
       RETURNING id, name, email, created_at`,
      [password_hash, userId]
    );
    return result.rows[0];
  }
};
