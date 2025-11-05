import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import dotenv from "dotenv";
import { UserRepo } from "../repositories/user.repo.js";
import { PasswordResetRepo } from "../repositories/passwordReset.repo.js";

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "1h";
const BCRYPT_SALT_ROUNDS = 10;

export const AuthService = {
  async signup({ name, email, password }) {
    const existing = await UserRepo.findByEmail(email);
    if (existing) throw { status: 409, message: "Email already exists" };

    const password_hash = await bcrypt.hash(password, BCRYPT_SALT_ROUNDS);
    const user = await UserRepo.create({ name, email, password_hash });

    return user;
  },

  async login({ email, password }) {
    const user = await UserRepo.findByEmail(email);
    if (!user) throw { status: 401, message: "Invalid credentials" };

    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) throw { status: 401, message: "Invalid credentials" };

    const token = jwt.sign(
      { sub: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );

    return {
      token,
      user: { id: user.id, name: user.name, email: user.email },
    };
  },

  async generateResetToken(email) {
    const user = await UserRepo.findByEmail(email);
    if (!user) return { ok: true }; // don't reveal whether email exists

    await PasswordResetRepo.deleteAllForUser(user.id);

    const token = crypto.randomBytes(32).toString("hex");
    const expires_at = new Date(Date.now() + 1000 * 60 * 60); // 1h

    await PasswordResetRepo.create({ user_id: user.id, token, expires_at });

    return { token, user };
  },

  async resetPassword({ token, newPassword }) {
    const record = await PasswordResetRepo.findByToken(token);
    if (!record) throw { status: 400, message: "Invalid token" };
    if (record.used) throw { status: 400, message: "Token already used" };
    if (new Date(record.expires_at) < new Date())
      throw { status: 400, message: "Token expired" };

    const password_hash = await bcrypt.hash(newPassword, BCRYPT_SALT_ROUNDS);
    await UserRepo.updatePassword(record.user_id, password_hash);
    await PasswordResetRepo.markUsed(record.id);

    return { ok: true };
  },
};
