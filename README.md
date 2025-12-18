# TicketBoss – Event Ticketing API

TicketBoss is a simple backend API that simulates real-time seat reservations for an event.  
It ensures that seats are never overbooked and provides instant accept/deny responses to partners.

This project is built as part of a backend intern technical assignment.

---

## Tech Stack
- Node.js
- Express.js
- In-memory storage (no database)

---

## Setup Instructions

### Prerequisites
- Node.js (LTS version)

### Steps to Run
1. Clone the repository
2. Install dependencies:
   npm install
3. Start the server:
   node index.js

The server will start at:
http://localhost:3000

---

## Seed Data

On server startup, the following event is initialized:

```json
{
  "eventId": "node-meetup-2025",
  "name": "Node.js Meet-up",
  "totalSeats": 500,
  "availableSeats": 500,
  "version": 0
}
