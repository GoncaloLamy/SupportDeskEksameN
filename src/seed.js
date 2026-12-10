import mongoose from "mongoose";
import connectDB from "./config/db.js";
import Ticket from "./models/Ticket.js";

async function seedTickets() {
  await connectDB();
  await Ticket.deleteMany({});
  await Ticket.insertMany([
    {
      title: "Network problem",
      description: "Unable to connect to the office network.",
    },
    {
      title: "System access",
      description: "A new employee needs access to internal systems.",
    },
    {
      title: "Broken equipment",
      description: "The employee's workstation monitor is not working.",
    },
  ]);
}

try {
  await seedTickets();
  console.log("Tickets seeded successfully");
} catch (error) {
  console.error("Ticket seeding failed:", error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
