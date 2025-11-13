import express from "express";
import Appointment from "../model/Appointment.js";
const router = express.Router();

router.get("/", async (req, res) => {
  const appointments = await Appointment.find();
  res.json(appointments);
});

router.post("/", async (req, res) => {
  const appointment = new Appointment(req.body);
  await appointment.save();
  res.json(appointment);
});

export default router;

