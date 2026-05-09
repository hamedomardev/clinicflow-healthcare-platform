import { Router } from "express";
import { analyticsRouter } from "./analytics.routes";
import { appointmentRouter } from "./appointment.routes";
import { authRouter } from "./auth.routes";
import { doctorRouter } from "./doctor.routes";
import { patientRouter } from "./patient.routes";
import { settingsRouter } from "./settings.routes";

export const apiRouter = Router();

apiRouter.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok", service: "clinicflow-api" });
});

apiRouter.use("/auth", authRouter);
apiRouter.use("/doctors", doctorRouter);
apiRouter.use("/patients", patientRouter);
apiRouter.use("/appointments", appointmentRouter);
apiRouter.use("/analytics", analyticsRouter);
apiRouter.use("/settings", settingsRouter);
