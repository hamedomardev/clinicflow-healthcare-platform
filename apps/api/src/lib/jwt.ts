import jwt from "jsonwebtoken";
import { Role } from "@prisma/client";

export type JwtUser = {
  id: string;
  role: Role;
};

const getJwtSecret = () => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET is not configured");
  }
  return secret;
};

export const signToken = (payload: JwtUser) =>
  jwt.sign(payload, getJwtSecret(), { expiresIn: "7d" });

export const verifyToken = (token: string) =>
  jwt.verify(token, getJwtSecret()) as JwtUser;
