const prisma = require("../lib/prisma")

const appointmentservices = require("../services/appointmentservices")

const newApp = async (req,res) =>{
    try{
    const newapp = await appointmentservices.createApp(req.body)
    res.status(201).json({
        message:"Appointment booked successfully",
        appointment: newapp
    })
    }

    catch(error){
        res.status(400).json({
        message: error.message,
    });
    }
}

const getAllAppointments = async (req,res) =>{
    try{
    const Allapp = await appointmentservices.getAllAppointments();
    res.status(200).json({
        message:"Appointments fetched successfully",
        appointments: Allapp
    })
}
    catch(error){
        res.status(400).json({
            message: error.message,
        })
}
}

const getApp = async (req,res) =>{
    const id = parseInt(req.params.id);
    const app = await appointmentservices.getApp(id);
    res.status(200).json({
        message:"Appointment found",
        appointments: app
    })
}

const updateApp = async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const { status } = req.body;

        const updatedApp = await appointmentservices.updateApp(id, status);

        res.status(200).json({
            message: "Status updated successfully",
            appointment: updatedApp,
        });

    } catch (error) {
        res.status(400).json({
            message: error.message,
        });
    }
};

module.exports = {
    newApp,
    getAllAppointments,
    getApp,
    updateApp
}