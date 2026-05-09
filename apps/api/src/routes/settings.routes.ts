import { Role } from "@prisma/client";
import { Router } from "express";
import { getSettings, patchSettings } from "../controllers/settings.controller";
import { requireAuth } from "../middleware/auth";
import { requireRoles } from "../middleware/roles";
import { validate } from "../middleware/validate";
import { updateSettingsSchema } from "../validations/settings.validation";

export const settingsRouter = Router();

settingsRouter.get("/", requireAuth, requireRoles(Role.ADMIN, Role.DOCTOR), getSettings);
settingsRouter.patch(
  "/",
  requireAuth,
  requireRoles(Role.ADMIN),
  validate(updateSettingsSchema),
  patchSettings
);
