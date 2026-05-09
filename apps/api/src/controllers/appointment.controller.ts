import { AppointmentStatus } from "@prisma/client";
import { Response } from "express";
import { AuthRequest } from "../middleware/auth";
import { asyncHandler } from "../middleware/error";
import {
  cancelAppointment,
  createAppointment,
  getAppointmentById,
  listAppointments,
  listMyAppointments,
  updateAppointmentStatus
} from "../services/appointment.service";

export const getAppointments = asyncHandler(async (req: AuthRequest, res: Response) => {
  const appointments = await listAppointments(req.user!, {
    status: req.query.status as AppointmentStatus | undefined,
    date: req.query.date as string | undefined
  });
  res.status(200).json({ appointments });
});

export const getMyAppointments = asyncHandler(async (req: AuthRequest, res: Response) => {
  const appointments = await listMyAppointments(req.user!);
  res.status(200).json({ appointments });
});

export const getAppointment = asyncHandler(async (req: AuthRequest, res: Response) => {
  const appointment = await getAppointmentById(req.params.id, req.user!);
  res.status(200).json({ appointment });
});

export const postAppointment = asyncHandler(async (req: AuthRequest, res: Response) => {
  const appointment = await createAppointment(req.user!, req.body);
  res.status(201).json({ appointment });
});

export const patchAppointmentStatus = asyncHandler(async (req: AuthRequest, res: Response) => {
  const appointment = await updateAppointmentStatus(req.params.id, req.user!, req.body);
  res.status(200).json({ appointment });
});

export const deleteAppointment = asyncHandler(async (req: AuthRequest, res: Response) => {
  const appointment = await cancelAppointment(req.params.id, req.user!);
  res.status(200).json({ appointment });
});
