import { NextFunction, Request, Response } from "express";
import { Role } from "@prisma/client";
import { verifyToken } from "../lib/jwt";
import { AppError } from "./error";

export type AuthUser = {
  id: string;
  role: Role;
};

export type AuthRequest = Request & {
  user?: AuthUser;
};

export const requireAuth = (req: AuthRequest, _res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith("Bearer ")) {
    return next(new AppError(401, "Authentication required"));
  }

  try {
    const token = authHeader.split(" ")[1];
    req.user = verifyToken(token);
    return next();
  } catch {
    return next(new AppError(401, "Invalid or expired token"));
  }
};
