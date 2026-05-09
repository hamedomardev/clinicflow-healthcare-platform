import { NextFunction, Response } from "express";
import { Role } from "@prisma/client";
import { AuthRequest } from "./auth";
import { AppError } from "./error";

export const requireRoles =
  (...roles: Role[]) =>
  (req: AuthRequest, _res: Response, next: NextFunction) => {
    if (!req.user) {
      return next(new AppError(401, "Authentication required"));
    }

    if (!roles.includes(req.user.role)) {
      return next(new AppError(403, "You do not have permission to perform this action"));
    }

    return next();
  };
