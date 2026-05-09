import { Prisma, Role } from "@prisma/client";
import { prisma } from "../lib/prisma";
import { AppError } from "../middleware/error";

const patientInclude = {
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

type UpdatePatientInput = {
  name?: string;
  email?: string;
  phone?: string;
  dateOfBirth?: string | null;
  gender?: string | null;
  address?: string | null;
};

export const getPatientProfileForUser = async (userId: string) => {
  const patient = await prisma.patient.findUnique({ where: { userId } });

  if (!patient) {
    throw new AppError(404, "Patient profile not found");
  }

  return patient;
};

export const listPatients = async (
  actor: { id: string; role: Role },
  query: { search?: string }
) => {
  const where: Prisma.PatientWhereInput = {};

  if (actor.role === Role.DOCTOR) {
    const doctor = await prisma.doctor.findUnique({ where: { userId: actor.id } });
    if (!doctor) {
      throw new AppError(404, "Doctor profile not found");
    }
    where.appointments = { some: { doctorId: doctor.id } };
  }

  if (query.search) {
    where.OR = [
      { user: { name: { contains: query.search, mode: "insensitive" } } },
      { user: { email: { contains: query.search, mode: "insensitive" } } },
      { gender: { contains: query.search, mode: "insensitive" } },
      { address: { contains: query.search, mode: "insensitive" } }
    ];
  }

  return prisma.patient.findMany({
    where,
    include: patientInclude,
    orderBy: { createdAt: "desc" }
  });
};

export const getPatientById = async (patientId: string, actor: { id: string; role: Role }) => {
  const patient = await prisma.patient.findUnique({
    where: { id: patientId },
    include: {
      ...patientInclude,
      appointments: {
        include: {
          doctor: { include: patientInclude }
        },
        orderBy: { date: "desc" }
      }
    }
  });

  if (!patient) {
    throw new AppError(404, "Patient not found");
  }

  if (actor.role === Role.PATIENT && patient.userId !== actor.id) {
    throw new AppError(403, "Patients can only view their own profile");
  }

  if (actor.role === Role.DOCTOR) {
    const doctor = await prisma.doctor.findUnique({ where: { userId: actor.id } });
    const hasAppointment = doctor
      ? await prisma.appointment.findFirst({
          where: { doctorId: doctor.id, patientId }
        })
      : null;

    if (!hasAppointment) {
      throw new AppError(403, "Doctors can only view assigned patients");
    }
  }

  return patient;
};

export const updatePatient = async (
  patientId: string,
  input: UpdatePatientInput,
  actor: { id: string; role: Role }
) => {
  const patient = await prisma.patient.findUnique({ where: { id: patientId } });

  if (!patient) {
    throw new AppError(404, "Patient not found");
  }

  if (actor.role === Role.PATIENT && patient.userId !== actor.id) {
    throw new AppError(403, "Patients can only update their own profile");
  }

  if (actor.role === Role.DOCTOR) {
    throw new AppError(403, "Doctors cannot update patient profiles");
  }

  const userData: Prisma.UserUpdateInput = {};
  if (input.name !== undefined) userData.name = input.name;
  if (input.email !== undefined) userData.email = input.email.toLowerCase();
  if (input.phone !== undefined) userData.phone = input.phone;

  return prisma.patient.update({
    where: { id: patientId },
    data: {
      dateOfBirth:
        input.dateOfBirth !== undefined
          ? input.dateOfBirth === null
            ? null
            : new Date(input.dateOfBirth)
          : undefined,
      gender: input.gender,
      address: input.address,
      user: Object.keys(userData).length > 0 ? { update: userData } : undefined
    },
    include: patientInclude
  });
};
