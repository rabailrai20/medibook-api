const prisma = require("../lib/prisma");

const createApp = async ({ patientId, doctorId, date, notes }) => {
  const user = await prisma.user.findUnique({
    where: {
      id: patientId,
    },
  });

  if (!user) {
    throw new Error("User doesn't exist");
  }

  const doc = await prisma.doctor.findUnique({
    where: {
      id: doctorId,
    },
  });

  if (!doc) {
    throw new Error("Doctor doesn't exist");
  }

  // Convert date into a Date object
  const appointmentDate = new Date(date);

  if (isNaN(appointmentDate.getTime())) {
    throw new Error("Invalid appointment date");
  }

  // Get day of week
  // Sunday = 0, Monday = 1, ... Saturday = 6
  const dayOfWeek = appointmentDate.getDay();

  // Find doctor's schedule for that day
  const schedule = await prisma.doctorSchedule.findFirst({
    where: {
      doctorId,
      dayOfWeek,
    },
  });

  if (!schedule) {
    throw new Error("Doctor is not available on this day");
  }

  // Convert appointment time into minutes
  const appointmentMinutes =
    appointmentDate.getHours() * 60 +
    appointmentDate.getMinutes();

  // Convert schedule start time into minutes
  const [startHour, startMinute] = schedule.startTime
    .split(":")
    .map(Number);

  const startMinutes = startHour * 60 + startMinute;

  // Convert schedule end time into minutes
  const [endHour, endMinute] = schedule.endTime
    .split(":")
    .map(Number);

  const endMinutes = endHour * 60 + endMinute;

  // Check working hours
  if (
    appointmentMinutes < startMinutes ||
    appointmentMinutes >= endMinutes
  ) {
    throw new Error(
      "Appointment time is outside doctor's working hours"
    );
  }

  // Check slot interval
  if (
    (appointmentMinutes - startMinutes) %
      schedule.slotMinutes !==
    0
  ) {
    throw new Error(
      "Appointment time does not match doctor's available slots"
    );
  }

  // Check if doctor is already booked
  const existingApp = await prisma.appointment.findFirst({
    where: {
      doctorId,
      date: appointmentDate,
      status: "SCHEDULED",
    },
  });

  if (existingApp) {
    throw new Error("Doctor is already booked at this time");
  }

  const newApp = await prisma.appointment.create({
    data: {
      patientId,
      doctorId,
      date: appointmentDate,
      notes,
    },
  });

  return newApp;
};

const getAllAppointments = async () => {
  const allApps = await prisma.appointment.findMany({
    include: {
      patient: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
      doctor: {
        select: {
          id: true,
          specialty: true,
        },
      },
    },
  });

  return allApps;
};

const getApp = async (id) => {
  const getApp = await prisma.appointment.findUnique({
    where: {
      id,
    },
  });

  if (!getApp) {
    throw new Error("Appointment not found!");
  }

  return getApp;
};

const updateApp = async (id, status) => {
  const app = await prisma.appointment.findUnique({
    where: {
      id,
    },
  });

  if (!app) {
    throw new Error("Appointment does not exist");
  }

  const updateapp = await prisma.appointment.update({
    where: {
      id,
    },
    data: {
      status: status,
    },
  });

  return updateapp;
};

module.exports = {
  createApp,
  getAllAppointments,
  getApp,
  updateApp,
};