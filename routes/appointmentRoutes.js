const express = require("express");

const {
  newApp,
  getAllAppointments,
  getApp,
  updateApp,
} = require("../controllers/appointmentController");

const {
  authenticateUser,
  isAdmin,
} = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/book", authenticateUser, newApp);

router.get("/", authenticateUser, getAllAppointments);

router.get("/:id", authenticateUser, getApp);

router.patch(
  "/:id",
  authenticateUser,
  isAdmin,
  updateApp
);

module.exports = router;