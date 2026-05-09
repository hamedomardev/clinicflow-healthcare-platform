import { Response } from "express";
import { AuthRequest } from "../middleware/auth";
import { asyncHandler } from "../middleware/error";
import { getDashboardAnalytics } from "../services/analytics.service";

export const dashboardAnalytics = asyncHandler(async (req: AuthRequest, res: Response) => {
  const analytics = await getDashboardAnalytics(req.user!);
  res.status(200).json(analytics);
});
