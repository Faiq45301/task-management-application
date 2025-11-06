// src/app.js
import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes.js"; // existing
import taskRoutes from "./routes/tasks.routes.js";
import { requestLogger } from "./middlewares/logger.middleware.js";
// src/app.js
import { errorHandler } from "./middlewares/errorHandler.js";


const app = express();

app.use(cors());
app.use(express.json());
app.use(requestLogger);

// mount routes
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

// error handler last
app.use(errorHandler);

export default app;
