import { AppointmentStatus } from "@prisma/client";
import { z } from "zod";

export const createAppointmentSchema = z.object({
  body: z.object({
    doctorId: z.string().min(1),
    date: z.string().datetime(),
    time: z.string().min(4),
    reason: z.string().optional(),
    notes: z.string().optional()
  })
});

export const updateAppointmentStatusSchema = z.object({
  params: z.object({
    id: z.string().min(1)
  }),
  body: z.object({
    status: z.nativeEnum(AppointmentStatus),
    notes: z.string().optional()
  })
});
