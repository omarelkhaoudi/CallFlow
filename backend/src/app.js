import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import { env } from "./config/env.js";
import { authRoutes } from "./routes/auth.routes.js";
import { leadsRoutes } from "./routes/leads.routes.js";
import { usersRoutes } from "./routes/users.routes.js";
import { resourceRoutes } from "./routes/resource.routes.js";
import { errorHandler, notFound } from "./middleware/error.js";

export function createApp(io) {
  const app = express();

  app.use(helmet());
  app.use(cors({ origin: env.clientUrl, credentials: true }));
  app.use(express.json({ limit: "1mb" }));
  app.use(morgan("dev"));
  app.use(rateLimit({ windowMs: 15 * 60 * 1000, limit: 300 }));
  app.use((req, _res, next) => {
    req.io = io;
    next();
  });

  app.get("/health", (_req, res) => res.json({ ok: true, service: "callflow-api" }));
  app.use("/api/auth", authRoutes);
  app.use("/api/leads", leadsRoutes);
  app.use("/api/users", usersRoutes);
  app.use("/api", resourceRoutes);
  app.use(notFound);
  app.use(errorHandler);

  return app;
}
