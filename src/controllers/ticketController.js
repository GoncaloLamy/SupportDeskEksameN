import ticketService from "../services/ticketService.js";
import mongoose from "mongoose";

async function getAllTickets(req, res) {
  const tickets = await ticketService.getAllTickets();
  res.status(200).json(tickets);
}

async function getTicketById(req, res) {
  const ticket = await ticketService.getTicketById(req.params.id);
  if (!ticket) {
    return res.status(404).json({ error: "Ticket not found" });
  }

  res.status(200).json(ticket);
}

async function createTicket(req, res) {
  const { title, description, status, assignedTo } = req.body ?? {};

  if (typeof title !== "string" || !title.trim()) {
    return res.status(400).json({ error: "Ticket title is required" });
  }

  const ticket = await ticketService.createTicket({
    title: title.trim(),
    description,
    status,
    assignedTo,
  });

  if (!ticket) {
    return res.status(409).json({ error: "A ticket with this title already exists" });
  }

  return res.status(201).json(ticket);
}

async function assignTicket(req, res) {
  const { ticketId, employeeId } = req.body ?? {};
  if (!ticketId || !employeeId) {
    return res.status(400).json({ error: "ticketId and employeeId are required" });
  }

  if (
    !mongoose.isObjectIdOrHexString(ticketId) ||
    !mongoose.isObjectIdOrHexString(employeeId)
  ) {
    return res.status(400).json({ error: "Invalid ticket or employee id" });
  }

  const result = await ticketService.assignTicket(ticketId, employeeId);
  if (result.error) {
    return res.status(result.status).json({ error: result.error });
  }

  return res.status(201).json(result.ticket);
}

async function changeTicketStatus(req, res) {
  const { employeeId, status } = req.body ?? {};
  if (!employeeId || !status) {
    return res.status(400).json({ error: "employeeId and status are required" });
  }

  if (!mongoose.isObjectIdOrHexString(employeeId)) {
    return res.status(400).json({ error: "Invalid employee id" });
  }

  const result = await ticketService.changeTicketStatus(
    req.params.id,
    employeeId,
    status,
  );
  if (result.error) {
    return res.status(result.status).json({ error: result.error });
  }

  return res.status(200).json(result.ticket);
}

export default {
  getAllTickets,
  getTicketById,
  createTicket,
  assignTicket,
  changeTicketStatus,
};
