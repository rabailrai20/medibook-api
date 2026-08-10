const prisma = require("../lib/prisma");


const createDoctor = async({userId,specialty,bio}) =>{
    const user = await prisma.user.findUnique({
        where:{
            id: userId,
        }
    })

    if(!user){
    throw new Error("User not found");
    }

    const doc = await prisma.doctor.findUnique({
        where: {
            userId,
        }
    })
    if(doc){
    throw new Error("Doctor already exists");
    }

    const newDoc = await prisma.doctor.create({
        data:{
            userId,
            specialty,
            bio
        }
    });
    return newDoc
}

const getAllDoctors = async () => {
  const allDocs = await prisma.doctor.findMany({
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
  });

  return allDocs;
};

const getDoc = async (id) => {
      const doc = await prisma.doctor.findUnique({
        where:{
            id:id
        }
      });
      if(!doc){
        throw new Error("Doctor not found")
      }
      return doc
    }

    const createSchedule = async ({
  doctorId,
  dayOfWeek,
  startTime,
  endTime,
  slotMinutes,
}) => {
  const doctor = await prisma.doctor.findUnique({
    where: {
      id: doctorId,
    },
  });

  if (!doctor) {
    throw new Error("Doctor not found");
  }

  const schedule = await prisma.doctorSchedule.create({
    data: {
      doctorId,
      dayOfWeek,
      startTime,
      endTime,
      slotMinutes,
    },
  });

  return schedule;
};

const getSchedules = async (doctorId) => {
  const schedules = await prisma.doctorSchedule.findMany({
    where: {
      doctorId,
    },
    orderBy: {
      dayOfWeek: "asc",
    },
  });

  return schedules;
};

const updateSchedule = async (
  id,
  { dayOfWeek, startTime, endTime, slotMinutes }
) => {
  const schedule = await prisma.doctorSchedule.findUnique({
    where: {
      id,
    },
  });

  if (!schedule) {
    throw new Error("Schedule not found");
  }

  const updatedSchedule = await prisma.doctorSchedule.update({
    where: {
      id,
    },
    data: {
      dayOfWeek,
      startTime,
      endTime,
      slotMinutes,
    },
  });

  return updatedSchedule;
};

const deleteSchedule = async (id) => {
  const schedule = await prisma.doctorSchedule.findUnique({
    where: {
      id,
    },
  });

  if (!schedule) {
    throw new Error("Schedule not found");
  }

  await prisma.doctorSchedule.delete({
    where: {
      id,
    },
  });

  return schedule;
};

module.exports = {
  createDoctor,
  getAllDoctors,
  getDoc,
  createSchedule,
  getSchedules,
  updateSchedule,
  deleteSchedule,
};
