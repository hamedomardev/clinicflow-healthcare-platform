import { Role } from "@prisma/client";
import { Router } from "express";
import {
  deleteDoctor,
  getDoctor,
  getDoctors,
  patchDoctor,
  postDoctor
} from "../controllers/doctor.controller";
import { requireAuth } from "../middleware/auth";
import { requireRoles } from "../middleware/roles";
import { validate } from "../middleware/validate";
import { createDoctorSchema, updateDoctorSchema } from "../validations/doctor.validation";

export const doctorRouter = Router();

doctorRouter.get("/", getDoctors);
doctorRouter.get("/:id", getDoctor);
doctorRouter.post("/", requireAuth, requireRoles(Role.ADMIN), validate(createDoctorSchema), postDoctor);
doctorRouter.patch(
  "/:id",
  requireAuth,
  requireRoles(Role.ADMIN, Role.DOCTOR),
  validate(updateDoctorSchema),
  patchDoctor
);
doctorRouter.delete("/:id", requireAuth, requireRoles(Role.ADMIN), deleteDoctor);
