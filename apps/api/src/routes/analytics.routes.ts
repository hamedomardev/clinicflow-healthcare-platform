import { Role } from "@prisma/client";
import { Router } from "express";
import { dashboardAnalytics } from "../controllers/analytics.controller";
import { requireAuth } from "../middleware/auth";
import { requireRoles } from "../middleware/roles";

export const analyticsRouter = Router();

analyticsRouter.get("/dashboard", requireAuth, requireRoles(Role.ADMIN, Role.DOCTOR), dashboardAnalytics);
