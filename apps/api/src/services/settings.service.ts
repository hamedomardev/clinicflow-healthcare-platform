import { Prisma } from "@prisma/client";
import { prisma } from "../lib/prisma";

const defaultSettings = {
  clinicName: "ClinicFlow Health Center",
  address: "New Cairo, Cairo, Egypt",
  phone: "Clinic reception",
  email: "hello@clinicflow.local",
  openingTime: "09:00",
  closingTime: "18:00"
};

export const getClinicSettings = async () => {
  const settings = await prisma.clinicSetting.findFirst({
    orderBy: { createdAt: "asc" }
  });

  if (settings) {
    return settings;
  }

  return prisma.clinicSetting.create({ data: defaultSettings });
};

export const updateClinicSettings = async (input: Prisma.ClinicSettingUpdateInput) => {
  const settings = await getClinicSettings();

  return prisma.clinicSetting.update({
    where: { id: settings.id },
    data: input
  });
};
