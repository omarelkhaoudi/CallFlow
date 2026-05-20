import { Router } from "express";
import { dashboard } from "../controllers/analytics.controller.js";
import { createScript, listCommissions, listNotifications, listScripts, markNotificationRead } from "../controllers/resources.controller.js";
import { authenticate, authorize } from "../middleware/auth.js";

export const resourceRoutes = Router();

resourceRoutes.get("/analytics/dashboard", authenticate, dashboard);
resourceRoutes.get("/analytics", authenticate, dashboard);
resourceRoutes.get("/commissions", authenticate, listCommissions);
resourceRoutes.get("/scripts", authenticate, listScripts);
resourceRoutes.post("/scripts", authenticate, authorize("ADMIN", "MANAGER"), createScript);
resourceRoutes.get("/notifications", authenticate, listNotifications);
resourceRoutes.patch("/notifications/:id/read", authenticate, markNotificationRead);
