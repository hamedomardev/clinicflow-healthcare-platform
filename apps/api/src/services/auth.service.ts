import { prisma } from "../lib/prisma";
import { comparePassword, hashPassword } from "../lib/password";
import { signToken } from "../lib/jwt";
import { sanitizeUser } from "../lib/sanitize";
import { AppError } from "../middleware/error";

type RegisterInput = {
  name: string;
  email: string;
  password: string;
  phone?: string;
  dateOfBirth?: string;
  gender?: string;
  address?: string;
};

type LoginInput = {
  email: string;
  password: string;
};

const userInclude = {
  doctorProfile: true,
  patientProfile: true
};

export const registerPatient = async (input: RegisterInput) => {
  const email = input.email.toLowerCase();
  const existingUser = await prisma.user.findUnique({ where: { email } });

  if (existingUser) {
    throw new AppError(409, "Email is already registered");
  }

  const passwordHash = await hashPassword(input.password);
  const user = await prisma.user.create({
    data: {
      name: input.name,
      email,
      phone: input.phone,
      passwordHash,
      role: "PATIENT",
      patientProfile: {
        create: {
          dateOfBirth: input.dateOfBirth ? new Date(input.dateOfBirth) : undefined,
          gender: input.gender,
          address: input.address
        }
      }
    },
    include: userInclude
  });

  return {
    token: signToken({ id: user.id, role: user.role }),
    user: sanitizeUser(user)
  };
};

export const loginUser = async (input: LoginInput) => {
  const user = await prisma.user.findUnique({
    where: { email: input.email.toLowerCase() },
    include: userInclude
  });

  if (!user) {
    throw new AppError(401, "Invalid email or password");
  }

  const isPasswordValid = await comparePassword(input.password, user.passwordHash);
  if (!isPasswordValid) {
    throw new AppError(401, "Invalid email or password");
  }

  return {
    token: signToken({ id: user.id, role: user.role }),
    user: sanitizeUser(user)
  };
};

export const getCurrentUser = async (userId: string) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: userInclude
  });

  if (!user) {
    throw new AppError(404, "User not found");
  }

  return sanitizeUser(user);
};
