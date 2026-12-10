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

async function assignIfFree(ticketId, employee) {
  await connectDB();
  const assignedAt = new Date();

  return Ticket.findOneAndUpdate(
    {
      _id: ticketId,
      $or: [{ assignedTo: null }, { assignedTo: { $exists: false } }],
    },
    {
      $set: { assignedTo: employee.name, assignedAt },
      $push: {
        assignments: {
          employeeId: employee._id,
          employeeName: employee.name,
          at: assignedAt,
        },
      },
    },
    { returnDocument: "after", runValidators: true },
  );
}

async function updateStatus(ticketId, employeeName, currentStatus, status) {
  await connectDB();
  return Ticket.findOneAndUpdate(
    { _id: ticketId, assignedTo: employeeName, status: currentStatus },
    { $set: { status } },
    { returnDocument: "after", runValidators: true },
  );
}

export default {
  findAll,
  findById,
  findByTitle,
  create,
  assignIfFree,
  updateStatus,
};
