import { z } from "zod";

export const createDoctorSchema = z.object({
  body: z.object({
    name: z.string().min(2),
    email: z.string().email(),
    password: z.string().min(8).default("password123"),
    phone: z.string().optional(),
    specialty: z.string().min(2),
    bio: z.string().min(10),
    experienceYears: z.coerce.number().int().min(0),
    consultationFee: z.coerce.number().min(0),
    location: z.string().min(2),
    availableFrom: z.string().min(4),
    availableTo: z.string().min(4)
  })
});

export const updateDoctorSchema = z.object({
  params: z.object({
    id: z.string().min(1)
  }),
  body: z.object({
    name: z.string().min(2).optional(),
    email: z.string().email().optional(),
    phone: z.string().optional(),
    specialty: z.string().min(2).optional(),
    bio: z.string().min(10).optional(),
    experienceYears: z.coerce.number().int().min(0).optional(),
    consultationFee: z.coerce.number().min(0).optional(),
    location: z.string().min(2).optional(),
    availableFrom: z.string().min(4).optional(),
    availableTo: z.string().min(4).optional(),
    isActive: z.boolean().optional()
  })
});
