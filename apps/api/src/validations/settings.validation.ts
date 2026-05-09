import { z } from "zod";

export const updateSettingsSchema = z.object({
  body: z.object({
    clinicName: z.string().min(2).optional(),
    address: z.string().min(2).optional(),
    phone: z.string().min(2).optional(),
    email: z.string().email().optional(),
    openingTime: z.string().min(4).optional(),
    closingTime: z.string().min(4).optional()
  })
});
