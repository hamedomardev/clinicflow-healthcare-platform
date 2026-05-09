import { Response } from "express";
import { AuthRequest } from "../middleware/auth";
import { asyncHandler } from "../middleware/error";
import { getCurrentUser, loginUser, registerPatient } from "../services/auth.service";

export const register = asyncHandler(async (req, res: Response) => {
  const result = await registerPatient(req.body);
  res.status(201).json(result);
});

export const login = asyncHandler(async (req, res: Response) => {
  const result = await loginUser(req.body);
  res.status(200).json(result);
});

export const me = asyncHandler(async (req: AuthRequest, res: Response) => {
  const user = await getCurrentUser(req.user!.id);
  res.status(200).json({ user });
});

export const logout = asyncHandler(async (_req, res: Response) => {
  res.status(200).json({ message: "Logged out successfully" });
});
