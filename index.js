const express = require("express");
const { v4: uuidv4 } = require("uuid");

const app = express();
app.use(express.json());

// ---------------- SEED EVENT DATA ----------------
let event = {
  eventId: "node-meetup-2025",
  name: "Node.js Meet-up",
  totalSeats: 500,
  availableSeats: 500,
  version: 0
};

let reservations = {};

// ---------------- RESERVE SEATS ----------------
app.post("/reservations", (req, res) => {
  const { partnerId, seats } = req.body;

  if (!partnerId || seats <= 0 || seats > 10) {
    return res.status(400).json({ error: "Invalid seat count" });
  }

  if (event.availableSeats < seats) {
    return res.status(409).json({ error: "Not enough seats left" });
  }

  const reservationId = uuidv4();

  event.availableSeats -= seats;
  event.version += 1;

  reservations[reservationId] = {
    reservationId,
    partnerId,
    seats,
    status: "confirmed"
  };

  res.status(201).json({
    reservationId,
    seats,
    status: "confirmed"
  });
});

// ---------------- CANCEL RESERVATION ----------------
app.delete("/reservations/:id", (req, res) => {
  const { id } = req.params;

  if (!reservations[id]) {
    return res.status(404).json({ error: "Reservation not found" });
  }

  event.availableSeats += reservations[id].seats;
  event.version += 1;

  delete reservations[id];

  res.status(204).send();
});

// ---------------- EVENT SUMMARY ----------------
app.get("/reservations", (req, res) => {
  res.status(200).json({
    eventId: event.eventId,
    name: event.name,
    totalSeats: event.totalSeats,
    availableSeats: event.availableSeats,
    reservationCount: event.totalSeats - event.availableSeats,
    version: event.version
  });
});

// ---------------- START SERVER ----------------
app.listen(3000, () => {
  console.log("TicketBoss API running on http://localhost:3000");
});
