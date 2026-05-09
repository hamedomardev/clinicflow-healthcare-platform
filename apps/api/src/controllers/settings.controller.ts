import { Response } from "express";
import { asyncHandler } from "../middleware/error";
import { getClinicSettings, updateClinicSettings } from "../services/settings.service";

export const getSettings = asyncHandler(async (_req, res: Response) => {
  const settings = await getClinicSettings();
  res.status(200).json({ settings });
});

export const patchSettings = asyncHandler(async (req, res: Response) => {
  const settings = await updateClinicSettings(req.body);
  res.status(200).json({ settings });
});
