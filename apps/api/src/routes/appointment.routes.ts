import { Role } from "@prisma/client";
import { Router } from "express";
import {
  deleteAppointment,
  getAppointment,
  getAppointments,
  getMyAppointments,
  patchAppointmentStatus,
  postAppointment
} from "../controllers/appointment.controller";
import { requireAuth } from "../middleware/auth";
import { requireRoles } from "../middleware/roles";
import { validate } from "../middleware/validate";
import {
  createAppointmentSchema,
  updateAppointmentStatusSchema
} from "../validations/appointment.validation";

export const appointmentRouter = Router();

appointmentRouter.get("/", requireAuth, getAppointments);
appointmentRouter.get("/my", requireAuth, getMyAppointments);
appointmentRouter.get("/:id", requireAuth, getAppointment);
appointmentRouter.post(
  "/",
  requireAuth,
  requireRoles(Role.PATIENT),
  validate(createAppointmentSchema),
  postAppointment
);
appointmentRouter.patch(
  "/:id/status",
  requireAuth,
  requireRoles(Role.ADMIN, Role.DOCTOR),
  validate(updateAppointmentStatusSchema),
  patchAppointmentStatus
);
appointmentRouter.delete("/:id", requireAuth, deleteAppointment);
