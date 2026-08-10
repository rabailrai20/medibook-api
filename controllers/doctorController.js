const prisma = require("../lib/prisma")
const doctorservices = require ("../services/doctorservices");


const createDoctor = async (req,res) =>{

    try{
    const newDoc = await doctorservices.createDoctor(req.body);
    res.status(200).json({
        message: "created doctor",
        newDoc:{
            id:newDoc.id,
            specialty: newDoc.specialty,
            bio : newDoc.bio
                },
    })
}
catch(error){
    res.status(401).json({
        message: error.message
    });
}
}

const getAllDoctors = async (req,res) =>{
    try{
        const getDoc = await doctorservices.getAllDoctors();
        res.status(200).json({
      message: "Doctors fetched successfully",
      doctors: getDoc,
        })
    }
    catch(error){
        res.status(500).json({
            message: error.message})
    }
}
const getDoc = async(req,res) =>{
    try{
        const id = parseInt(req.params.id);
        const doc = await doctorservices.getDoc(id);
        res.status(200).json({
            message:"Doctor Fetched",
            doctor: doc
        })

    }
    catch(error){
        res.status(500).json({
        message: error.message})
    }
}

const createSchedule = async (req, res) => {
  try {
    const doctorId = parseInt(req.params.doctorId);

    const schedule = await doctorservices.createSchedule({
      doctorId,
      ...req.body,
    });

    res.status(201).json({
      message: "Schedule created successfully",
      schedule,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};

const getSchedules = async (req, res) => {
  try {
    const doctorId = parseInt(req.params.doctorId);

    const schedules = await doctorservices.getSchedules(doctorId);

    res.status(200).json({
      message: "Schedules fetched successfully",
      schedules,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};

const updateSchedule = async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    const schedule = await doctorservices.updateSchedule(
      id,
      req.body
    );

    res.status(200).json({
      message: "Schedule updated successfully",
      schedule,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};

const deleteSchedule = async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    await doctorservices.deleteSchedule(id);

    res.status(200).json({
      message: "Schedule deleted successfully",
    });
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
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
