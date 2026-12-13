const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let appointments = [];

app.get("/", (req, res) => {
  res.send("Appointly Backend is Running!");
});

app.get("/api/services", (req, res) => {
  res.json([
    "Doctor Consultation",
    "Beauty & Salon",
    "Dental Care",
    "Home Cleaning",
    "Fitness Session",
    "Eye Check-up"
  ]);
});

app.get("/api/appointments", (req, res) => {
  res.json(appointments);
});

app.post("/api/appointments", (req, res) => {
  const { name, email, service, date, time } = req.body;

  if (!name || !email || !service || !date || !time) {
    return res.status(400).json({
      message: "Please fill all details"
    });
  }

  if (appointments.some(a => a.date === date && a.time === time)) {
    return res.status(409).json({
      message: "Time slot already booked"
    });
  }

  const booking = {
    id: Date.now().toString(),
    name, email, service, date, time,
    status: "Upcoming"
  };

  appointments.push(booking);

  res.status(201).json({
    message: "Appointment booked successfully!",
    booking
  });
});

app.delete("/api/appointments/:id", (req, res) => {
  const booking = appointments.find(
    a => a.id === req.params.id
  );

  if (!booking) {
    return res.status(404).json({
      message: "Booking not found"
    });
  }

  booking.status = "Cancelled";

  res.json({ message: "Appointment cancelled!" });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("Appointly running on port " + PORT);
});