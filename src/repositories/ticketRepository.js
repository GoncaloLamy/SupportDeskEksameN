import Ticket from "../models/Ticket.js";
import connectDB from "../config/db.js";

async function findAll() {
  await connectDB();
  return Ticket.find();
}

async function findById(id) {
  await connectDB();
  return Ticket.findById(id);
}

async function findByTitle(title) {
  await connectDB();
  return Ticket.findOne({ title });
}

async function create(ticketData) {
  await connectDB();
  return Ticket.create(ticketData);
}

export default { findAll, findById, findByTitle, create };
