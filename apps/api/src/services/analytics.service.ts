import { AppointmentStatus, Role } from "@prisma/client";
import { prisma } from "../lib/prisma";
import { AppError } from "../middleware/error";

const getDoctorScope = async (actor: { id: string; role: Role }) => {
  if (actor.role !== Role.DOCTOR) {
    return {};
  }

  const doctor = await prisma.doctor.findUnique({ where: { userId: actor.id } });
  if (!doctor) {
    throw new AppError(404, "Doctor profile not found");
  }

  return { doctorId: doctor.id };
};

export const getDashboardAnalytics = async (actor: { id: string; role: Role }) => {
  const appointmentWhere = await getDoctorScope(actor);

  const [
    doctors,
    patients,
    appointments,
    pending,
    confirmed,
    cancelled,
    completed,
    groupedByStatus,
    recentAppointments
  ] = await Promise.all([
    actor.role === Role.ADMIN ? prisma.doctor.count({ where: { isActive: true } }) : 1,
    actor.role === Role.ADMIN
      ? prisma.patient.count()
      : prisma.appointment
          .findMany({
            where: appointmentWhere,
            distinct: ["patientId"],
            select: { patientId: true }
          })
          .then((rows) => rows.length),
    prisma.appointment.count({ where: appointmentWhere }),
    prisma.appointment.count({ where: { ...appointmentWhere, status: AppointmentStatus.PENDING } }),
    prisma.appointment.count({
      where: { ...appointmentWhere, status: AppointmentStatus.CONFIRMED }
    }),
    prisma.appointment.count({
      where: { ...appointmentWhere, status: AppointmentStatus.CANCELLED }
    }),
    prisma.appointment.count({
      where: { ...appointmentWhere, status: AppointmentStatus.COMPLETED }
    }),
    prisma.appointment.groupBy({
      by: ["status"],
      where: appointmentWhere,
      _count: { status: true }
    }),
    prisma.appointment.findMany({
      where: appointmentWhere,
      include: {
        doctor: { include: { user: { select: { name: true, email: true } } } },
        patient: { include: { user: { select: { name: true, email: true } } } }
      },
      orderBy: [{ date: "desc" }, { time: "asc" }],
      take: 8
    })
  ]);

  const statusMap = Object.fromEntries(
    groupedByStatus.map((group) => [group.status, group._count.status])
  );

  const appointmentsByStatus = Object.values(AppointmentStatus).map((status) => ({
    status,
    count: statusMap[status] ?? 0
  }));

  return {
    totals: {
      doctors,
      patients,
      appointments,
      pending,
      confirmed,
      cancelled,
      completed
    },
    appointmentsByStatus,
    recentAppointments
  };
};
