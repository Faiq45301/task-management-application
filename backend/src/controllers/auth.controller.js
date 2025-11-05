import Joi from "joi";
import { AuthService } from "../services/auth.service.js";
import { sendResetEmail } from "../utils/email.js";

const signupSchema = Joi.object({
  name: Joi.string().min(2).max(100).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

const resetSchema = Joi.object({
  token: Joi.string().required(),
  newPassword: Joi.string().min(6).required(),
});

export const AuthController = {
  async signup(req, res, next) {
    try {
      const { error, value } = signupSchema.validate(req.body);
      if (error) return res.status(400).json({ error: error.message });

      const user = await AuthService.signup(value);
      res.status(201).json({ user });
    } catch (err) {
      next(err);
    }
  },

  async login(req, res, next) {
    try {
      const { error, value } = loginSchema.validate(req.body);
      if (error) return res.status(400).json({ error: error.message });

      const result = await AuthService.login(value);
      res.json(result);
    } catch (err) {
      next(err);
    }
  },

  async forgotPassword(req, res, next) {
    try {
      const { email } = req.body;
      if (!email) return res.status(400).json({ error: "Email is required" });

      const { token, user } = await AuthService.generateResetToken(email);

      if (token && user) {
        const resetUrl = `${process.env.FRONTEND_URL}/reset-password?token=${token}`;
        await sendResetEmail({ to: user.email, name: user.name, resetUrl });
      }

      res.json({ ok: true });
    } catch (err) {
      next(err);
    }
  },

  async resetPassword(req, res, next) {
    try {
      const { error, value } = resetSchema.validate(req.body);
      if (error) return res.status(400).json({ error: error.message });

      await AuthService.resetPassword(value);
      res.json({ ok: true, message: "Password updated successfully" });
    } catch (err) {
      next(err);
    }
  },
};
