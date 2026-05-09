import { AppointmentStatus, Role } from "@prisma/client";
import { prisma } from "../lib/prisma";
import { AppError } from "../middleware/error";
import { getPatientProfileForUser } from "./patient.service";

const appointmentInclude = {
  doctor: {
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
          phone: true,
          role: true
        }
      }
    }
  },
  patient: {
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
          phone: true,
          role: true
        }
      }
    }
  }
};

type AppointmentQuery = {
  status?: AppointmentStatus;
  date?: string;
};

const buildActorWhere = async (actor: { id: string; role: Role }) => {
  if (actor.role === Role.ADMIN) {
    return {};
  }

  if (actor.role === Role.DOCTOR) {
    const doctor = await prisma.doctor.findUnique({ where: { userId: actor.id } });
    if (!doctor) {
      throw new AppError(404, "Doctor profile not found");
    }
    return { doctorId: doctor.id };
  }

  const patient = await getPatientProfileForUser(actor.id);
  return { patientId: patient.id };
};

export const listAppointments = async (
  actor: { id: string; role: Role },
  query: AppointmentQuery
) => {
  const actorWhere = await buildActorWhere(actor);
  const where = {
    ...actorWhere,
    ...(query.status ? { status: query.status } : {}),
    ...(query.date ? { date: new Date(query.date) } : {})
  };

  return prisma.appointment.findMany({
    where,
    include: appointmentInclude,
    orderBy: [{ date: "desc" }, { time: "asc" }]
  });
};

export const listMyAppointments = async (actor: { id: string; role: Role }) =>
  listAppointments(actor, {});

export const getAppointmentById = async (
  appointmentId: string,
  actor: { id: string; role: Role }
) => {
  const appointment = await prisma.appointment.findUnique({
    where: { id: appointmentId },
    include: appointmentInclude
  });

  if (!appointment) {
    throw new AppError(404, "Appointment not found");
  }

  if (actor.role === Role.PATIENT) {
    const patient = await getPatientProfileForUser(actor.id);
    if (appointment.patientId !== patient.id) {
      throw new AppError(403, "Patients can only view their own appointments");
    }
  }

  if (actor.role === Role.DOCTOR) {
    const doctor = await prisma.doctor.findUnique({ where: { userId: actor.id } });
    if (!doctor || appointment.doctorId !== doctor.id) {
      throw new AppError(403, "Doctors can only view their own appointments");
    }
  }

  return appointment;
};

export const createAppointment = async (
  actor: { id: string; role: Role },
  input: {
    doctorId: string;
    date: string;
    time: string;
    reason?: string;
    notes?: string;
  }
) => {
  if (actor.role !== Role.PATIENT) {
    throw new AppError(403, "Only patients can book appointments");
  }

  const patient = await getPatientProfileForUser(actor.id);
  const doctor = await prisma.doctor.findFirst({
    where: { id: input.doctorId, isActive: true }
  });

  if (!doctor) {
    throw new AppError(404, "Doctor not found or inactive");
  }

  const appointmentDate = new Date(input.date);
  const conflictingAppointment = await prisma.appointment.findFirst({
    where: {
      doctorId: input.doctorId,
      date: appointmentDate,
      time: input.time,
      status: { not: AppointmentStatus.CANCELLED }
    }
  });

  if (conflictingAppointment) {
    throw new AppError(409, "This appointment slot is already booked");
  }

  return prisma.appointment.create({
    data: {
      doctorId: input.doctorId,
      patientId: patient.id,
      date: appointmentDate,
      time: input.time,
      status: AppointmentStatus.PENDING,
      reason: input.reason,
      notes: input.notes
    },
    include: appointmentInclude
  });
};

export const updateAppointmentStatus = async (
  appointmentId: string,
  actor: { id: string; role: Role },
  input: { status: AppointmentStatus; notes?: string }
) => {
  const appointment = await prisma.appointment.findUnique({ where: { id: appointmentId } });

  if (!appointment) {
    throw new AppError(404, "Appointment not found");
  }

  if (actor.role === Role.PATIENT) {
    throw new AppError(403, "Patients can cancel appointments using the cancel endpoint");
  }

  if (actor.role === Role.DOCTOR) {
    const doctor = await prisma.doctor.findUnique({ where: { userId: actor.id } });
    if (!doctor || appointment.doctorId !== doctor.id) {
      throw new AppError(403, "Doctors can only manage their own appointments");
    }
  }

  return prisma.appointment.update({
    where: { id: appointmentId },
    data: {
      status: input.status,
      notes: input.notes
    },
    include: appointmentInclude
  });
};

export const cancelAppointment = async (
  appointmentId: string,
  actor: { id: string; role: Role }
) => {
  const appointment = await prisma.appointment.findUnique({ where: { id: appointmentId } });

  if (!appointment) {
    throw new AppError(404, "Appointment not found");
  }

  if (actor.role === Role.PATIENT) {
    const patient = await getPatientProfileForUser(actor.id);
    if (appointment.patientId !== patient.id) {
      throw new AppError(403, "Patients can only cancel their own appointments");
    }
  }

  if (actor.role === Role.DOCTOR) {
    const doctor = await prisma.doctor.findUnique({ where: { userId: actor.id } });
    if (!doctor || appointment.doctorId !== doctor.id) {
      throw new AppError(403, "Doctors can only cancel their own appointments");
    }
  }

  return prisma.appointment.update({
    where: { id: appointmentId },
    data: { status: AppointmentStatus.CANCELLED },
    include: appointmentInclude
  });
};
