import pool from "../config/db.js";

export const PasswordResetRepo = {
  async create({ user_id, token, expires_at }) {
    const result = await pool.query(
      `INSERT INTO password_reset_tokens (user_id, token, expires_at)
       VALUES ($1, $2, $3)
       RETURNING id, user_id, token, expires_at, used, created_at`,
      [user_id, token, expires_at]
    );
    return result.rows[0];
  },

  async findByToken(token) {
    const result = await pool.query(
      `SELECT * FROM password_reset_tokens WHERE token = $1`,
      [token]
    );
    return result.rows[0] ?? null;
  },

  async markUsed(id) {
    await pool.query(
      `UPDATE password_reset_tokens SET used = true WHERE id = $1`,
      [id]
    );
  },

  async deleteAllForUser(user_id) {
    await pool.query(
      `DELETE FROM password_reset_tokens WHERE user_id = $1`,
      [user_id]
    );
  }
};
