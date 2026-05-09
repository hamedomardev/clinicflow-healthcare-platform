import { AppointmentStatus, PrismaClient, Role } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const password = "password123";

const dayOffset = (days: number) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  date.setUTCHours(0, 0, 0, 0);
  return date;
};

async function main() {
  const passwordHash = await bcrypt.hash(password, 10);

  await prisma.appointment.deleteMany();
  await prisma.doctor.deleteMany();
  await prisma.patient.deleteMany();
  await prisma.clinicSetting.deleteMany();
  await prisma.user.deleteMany();

  const admin = await prisma.user.create({
    data: {
      name: "ClinicFlow Admin",
      email: "admin@clinicflow.com",
      passwordHash,
      role: Role.ADMIN
    }
  });

  const doctorUsers = await Promise.all([
    prisma.user.create({
      data: {
        name: "Dr. Salma Hassan",
        email: "doctor1@clinicflow.com",
        passwordHash,
        role: Role.DOCTOR,
        doctorProfile: {
          create: {
            specialty: "Cardiology",
            bio: "Cardiologist focused on preventive heart care, hypertension management, and long-term wellness plans.",
            experienceYears: 12,
            consultationFee: 750,
            location: "New Cairo Clinic",
            availableFrom: "09:00",
            availableTo: "15:00"
          }
        }
      },
      include: { doctorProfile: true }
    }),
    prisma.user.create({
      data: {
        name: "Dr. Youssef Nabil",
        email: "doctor2@clinicflow.com",
        passwordHash,
        role: Role.DOCTOR,
        doctorProfile: {
          create: {
            specialty: "Dermatology",
            bio: "Dermatologist treating acne, eczema, hair concerns, and cosmetic dermatology follow-ups.",
            experienceYears: 9,
            consultationFee: 600,
            location: "Heliopolis Branch",
            availableFrom: "10:00",
            availableTo: "17:00"
          }
        }
      },
      include: { doctorProfile: true }
    }),
    prisma.user.create({
      data: {
        name: "Dr. Mariam Adel",
        email: "doctor3@clinicflow.com",
        passwordHash,
        role: Role.DOCTOR,
        doctorProfile: {
          create: {
            specialty: "Pediatrics",
            bio: "Pediatrician supporting newborn care, vaccination plans, nutrition, and child development checkups.",
            experienceYears: 7,
            consultationFee: 550,
            location: "Maadi Clinic",
            availableFrom: "12:00",
            availableTo: "19:00"
          }
        }
      },
      include: { doctorProfile: true }
    })
  ]);

  const patientUsers = await Promise.all([
    prisma.user.create({
      data: {
        name: "Nour Khaled",
        email: "patient1@clinicflow.com",
        passwordHash,
        role: Role.PATIENT,
        patientProfile: {
          create: {
            dateOfBirth: new Date("1994-04-13T00:00:00.000Z"),
            gender: "Female",
            address: "Nasr City, Cairo"
          }
        }
      },
      include: { patientProfile: true }
    }),
    prisma.user.create({
      data: {
        name: "Omar Tarek",
        email: "patient2@clinicflow.com",
        passwordHash,
        role: Role.PATIENT,
        patientProfile: {
          create: {
            dateOfBirth: new Date("1988-08-21T00:00:00.000Z"),
            gender: "Male",
            address: "Sheikh Zayed, Giza"
          }
        }
      },
      include: { patientProfile: true }
    }),
    prisma.user.create({
      data: {
        name: "Layla Samir",
        email: "patient3@clinicflow.com",
        passwordHash,
        role: Role.PATIENT,
        patientProfile: {
          create: {
            dateOfBirth: new Date("2018-02-06T00:00:00.000Z"),
            gender: "Female",
            address: "Maadi, Cairo"
          }
        }
      },
      include: { patientProfile: true }
    })
  ]);

  const doctors = doctorUsers.map((user) => user.doctorProfile!);
  const patients = patientUsers.map((user) => user.patientProfile!);

  await prisma.appointment.createMany({
    data: [
      {
        doctorId: doctors[0].id,
        patientId: patients[0].id,
        date: dayOffset(1),
        time: "10:00",
        status: AppointmentStatus.PENDING,
        reason: "Follow-up for blood pressure"
      },
      {
        doctorId: doctors[0].id,
        patientId: patients[1].id,
        date: dayOffset(2),
        time: "11:30",
        status: AppointmentStatus.CONFIRMED,
        reason: "Chest discomfort consultation"
      },
      {
        doctorId: doctors[1].id,
        patientId: patients[0].id,
        date: dayOffset(3),
        time: "12:00",
        status: AppointmentStatus.CONFIRMED,
        reason: "Skin irritation"
      },
      {
        doctorId: doctors[1].id,
        patientId: patients[2].id,
        date: dayOffset(-4),
        time: "14:00",
        status: AppointmentStatus.COMPLETED,
        reason: "Eczema treatment plan",
        notes: "Improving with prescribed cream."
      },
      {
        doctorId: doctors[2].id,
        patientId: patients[2].id,
        date: dayOffset(4),
        time: "13:00",
        status: AppointmentStatus.PENDING,
        reason: "Routine pediatric checkup"
      },
      {
        doctorId: doctors[2].id,
        patientId: patients[1].id,
        date: dayOffset(-2),
        time: "16:00",
        status: AppointmentStatus.CANCELLED,
        reason: "Child fever consultation"
      },
      {
        doctorId: doctors[0].id,
        patientId: patients[2].id,
        date: dayOffset(-7),
        time: "09:30",
        status: AppointmentStatus.COMPLETED,
        reason: "Family history review",
        notes: "Recommended annual follow-up."
      },
      {
        doctorId: doctors[1].id,
        patientId: patients[1].id,
        date: dayOffset(5),
        time: "15:30",
        status: AppointmentStatus.PENDING,
        reason: "Hair loss assessment"
      }
    ]
  });

  await prisma.clinicSetting.create({
    data: {
      clinicName: "ClinicFlow Health Center",
      address: "New Cairo, Cairo, Egypt",
      phone: "Clinic reception",
      email: "hello@clinicflow.local",
      openingTime: "09:00",
      closingTime: "18:00"
    }
  });

  console.log("Seed completed", {
    admin: admin.email,
    doctors: doctorUsers.length,
    patients: patientUsers.length
  });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
