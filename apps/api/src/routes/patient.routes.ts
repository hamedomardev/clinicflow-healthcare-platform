import { Role } from "@prisma/client";
import { Router } from "express";
import { getPatient, getPatients, patchPatient } from "../controllers/patient.controller";
import { requireAuth } from "../middleware/auth";
import { requireRoles } from "../middleware/roles";
import { validate } from "../middleware/validate";
import { updatePatientSchema } from "../validations/patient.validation";

export const patientRouter = Router();

patientRouter.get("/", requireAuth, requireRoles(Role.ADMIN, Role.DOCTOR), getPatients);
patientRouter.get("/:id", requireAuth, getPatient);
patientRouter.patch("/:id", requireAuth, validate(updatePatientSchema), patchPatient);
