import { z } from "zod";

export const updatePatientSchema = z.object({
  params: z.object({
    id: z.string().min(1)
  }),
  body: z.object({
    name: z.string().min(2).optional(),
    email: z.string().email().optional(),
    phone: z.string().optional(),
    dateOfBirth: z.string().datetime().nullable().optional(),
    gender: z.string().nullable().optional(),
    address: z.string().nullable().optional()
  })
});
