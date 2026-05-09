import { Response } from "express";
import { AuthRequest } from "../middleware/auth";
import { asyncHandler } from "../middleware/error";
import { getPatientById, listPatients, updatePatient } from "../services/patient.service";

export const getPatients = asyncHandler(async (req: AuthRequest, res: Response) => {
  const patients = await listPatients(req.user!, {
    search: req.query.search as string | undefined
  });
  res.status(200).json({ patients });
});

export const getPatient = asyncHandler(async (req: AuthRequest, res: Response) => {
  const patient = await getPatientById(req.params.id, req.user!);
  res.status(200).json({ patient });
});

export const patchPatient = asyncHandler(async (req: AuthRequest, res: Response) => {
  const patient = await updatePatient(req.params.id, req.body, req.user!);
  res.status(200).json({ patient });
});
