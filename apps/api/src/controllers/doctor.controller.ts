import { Response } from "express";
import { AuthRequest } from "../middleware/auth";
import { asyncHandler } from "../middleware/error";
import {
  createDoctor,
  deactivateDoctor,
  getDoctorById,
  listDoctors,
  updateDoctor
} from "../services/doctor.service";

export const getDoctors = asyncHandler(async (req, res: Response) => {
  const doctors = await listDoctors({
    search: req.query.search as string | undefined,
    specialty: req.query.specialty as string | undefined
  });
  res.status(200).json({ doctors });
});

export const getDoctor = asyncHandler(async (req, res: Response) => {
  const doctor = await getDoctorById(req.params.id);
  res.status(200).json({ doctor });
});

export const postDoctor = asyncHandler(async (req, res: Response) => {
  const doctor = await createDoctor(req.body);
  res.status(201).json({ doctor });
});

export const patchDoctor = asyncHandler(async (req: AuthRequest, res: Response) => {
  const doctor = await updateDoctor(req.params.id, req.body, req.user!);
  res.status(200).json({ doctor });
});

export const deleteDoctor = asyncHandler(async (req, res: Response) => {
  const doctor = await deactivateDoctor(req.params.id);
  res.status(200).json({ doctor });
});
