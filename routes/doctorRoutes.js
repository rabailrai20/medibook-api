const express = require("express");

const {
  createDoctor,
  getAllDoctors,
  getDoc,
  createSchedule,
  getSchedules,
  updateSchedule,
  deleteSchedule,
} = require("../controllers/doctorController");

const {
  authenticateUser,
  isAdmin,
} = require("../middleware/authMiddleware");

const router = express.Router();

// Get all doctors
router.get("/", getAllDoctors);

// Create doctor - Admin only
router.post(
  "/create-doctor",
  authenticateUser,
  isAdmin,
  createDoctor
);

// Create doctor schedule - Admin only
router.post(
  "/:doctorId/schedule",
  authenticateUser,
  isAdmin,
  createSchedule
);

// Get doctor's schedules
router.get(
  "/:doctorId/schedule",
  authenticateUser,
  getSchedules
);

// Update schedule - Admin only
router.patch(
  "/schedule/:id",
  authenticateUser,
  isAdmin,
  updateSchedule
);

// Delete schedule - Admin only
router.delete(
  "/schedule/:id",
  authenticateUser,
  isAdmin,
  deleteSchedule
);

// Get single doctor
router.get("/:id", getDoc);

module.exports = router;