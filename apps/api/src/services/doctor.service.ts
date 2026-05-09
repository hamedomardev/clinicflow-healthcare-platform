import { Prisma, Role } from "@prisma/client";
import { prisma } from "../lib/prisma";
import { hashPassword } from "../lib/password";
import { sanitizeUser } from "../lib/sanitize";
import { AppError } from "../middleware/error";

const doctorInclude = {
  user: {
    select: {
      id: true,
      name: true,
      email: true,
      phone: true,
      role: true,
      createdAt: true,
      updatedAt: true
    }
  }
};

type CreateDoctorInput = {
  name: string;
  email: string;
  password: string;
  phone?: string;
  specialty: string;
  bio: string;
  experienceYears: number;
  consultationFee: number;
  location: string;
  availableFrom: string;
  availableTo: string;
};

type UpdateDoctorInput = Partial<Omit<CreateDoctorInput, "password">> & {
  isActive?: boolean;
};

export const listDoctors = async (query: { search?: string; specialty?: string }) => {
  const where: Prisma.DoctorWhereInput = {
    isActive: true
  };

  if (query.specialty) {
    where.specialty = { contains: query.specialty, mode: "insensitive" };
  }

  if (query.search) {
    where.OR = [
      { specialty: { contains: query.search, mode: "insensitive" } },
      { location: { contains: query.search, mode: "insensitive" } },
      { user: { name: { contains: query.search, mode: "insensitive" } } },
      { user: { email: { contains: query.search, mode: "insensitive" } } }
    ];
  }

  return prisma.doctor.findMany({
    where,
    include: doctorInclude,
    orderBy: { createdAt: "desc" }
  });
};

export const getDoctorById = async (id: string) => {
  const doctor = await prisma.doctor.findFirst({
    where: { id, isActive: true },
    include: doctorInclude
  });

  if (!doctor) {
    throw new AppError(404, "Doctor not found");
  }

  return doctor;
};

export const createDoctor = async (input: CreateDoctorInput) => {
  const existingUser = await prisma.user.findUnique({
    where: { email: input.email.toLowerCase() }
  });

  if (existingUser) {
    throw new AppError(409, "Email is already registered");
  }

  const passwordHash = await hashPassword(input.password);

  const user = await prisma.user.create({
    data: {
      name: input.name,
      email: input.email.toLowerCase(),
      phone: input.phone,
      passwordHash,
      role: Role.DOCTOR,
      doctorProfile: {
        create: {
          specialty: input.specialty,
          bio: input.bio,
          experienceYears: input.experienceYears,
          consultationFee: input.consultationFee,
          location: input.location,
          availableFrom: input.availableFrom,
          availableTo: input.availableTo
        }
      }
    },
    include: {
      doctorProfile: true
    }
  });

  return sanitizeUser(user);
};

export const updateDoctor = async (
  doctorId: string,
  input: UpdateDoctorInput,
  actor: { id: string; role: Role }
) => {
  const doctor = await prisma.doctor.findUnique({ where: { id: doctorId } });

  if (!doctor) {
    throw new AppError(404, "Doctor not found");
  }

  if (actor.role === Role.DOCTOR) {
    const ownProfile = await prisma.doctor.findUnique({
      where: { userId: actor.id }
    });

    if (!ownProfile || ownProfile.id !== doctorId) {
      throw new AppError(403, "Doctors can only update their own profile");
    }
  }

  const userData: Prisma.UserUpdateInput = {};
  if (input.name !== undefined) userData.name = input.name;
  if (input.email !== undefined) userData.email = input.email.toLowerCase();
  if (input.phone !== undefined) userData.phone = input.phone;

  const doctorData: Prisma.DoctorUpdateInput = {};
  if (input.specialty !== undefined) doctorData.specialty = input.specialty;
  if (input.bio !== undefined) doctorData.bio = input.bio;
  if (input.experienceYears !== undefined) doctorData.experienceYears = input.experienceYears;
  if (input.consultationFee !== undefined) doctorData.consultationFee = input.consultationFee;
  if (input.location !== undefined) doctorData.location = input.location;
  if (input.availableFrom !== undefined) doctorData.availableFrom = input.availableFrom;
  if (input.availableTo !== undefined) doctorData.availableTo = input.availableTo;
  if (input.isActive !== undefined && actor.role === Role.ADMIN) doctorData.isActive = input.isActive;

  return prisma.doctor.update({
    where: { id: doctorId },
    data: {
      ...doctorData,
      user: Object.keys(userData).length > 0 ? { update: userData } : undefined
    },
    include: doctorInclude
  });
};

export const deactivateDoctor = async (doctorId: string) => {
  const doctor = await prisma.doctor.findUnique({ where: { id: doctorId } });

  if (!doctor) {
    throw new AppError(404, "Doctor not found");
  }

  return prisma.doctor.update({
    where: { id: doctorId },
    data: { isActive: false },
    include: doctorInclude
  });
};
