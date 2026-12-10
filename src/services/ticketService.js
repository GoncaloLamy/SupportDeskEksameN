import ticketRepository from "../repositories/ticketRepository.js";
import employeeRepository from "../repositories/employeeRepository.js";

async function getAllTickets() {
  return ticketRepository.findAll();
}

async function getTicketById(id) {
  return ticketRepository.findById(id);
}

async function createTicket(ticketData) {
  const existingTicket = await ticketRepository.findByTitle(ticketData.title);
  if (existingTicket) {
    return null;
  }

  return ticketRepository.create(ticketData);
}

async function assignTicket(ticketId, employeeId) {
  const employee = await employeeRepository.findById(employeeId);
  if (!employee) {
    return { status: 404, error: "Employee not found" };
  }

  const ticket = await ticketRepository.assignIfFree(ticketId, employee);
  if (ticket) {
    return { ticket };
  }

  const existingTicket = await ticketRepository.findById(ticketId);
  if (!existingTicket) {
    return { status: 404, error: "Ticket not found" };
  }

  return { status: 409, error: "Ticket is already assigned" };
}

async function changeTicketStatus(ticketId, employeeId, status) {
  const allowedStatuses = ["open", "in_progress", "closed"];
  if (!allowedStatuses.includes(status)) {
    return { status: 400, error: "Invalid ticket status" };
  }

  const employee = await employeeRepository.findById(employeeId);
  if (!employee) {
    return { status: 404, error: "Employee not found" };
  }

  const ticket = await ticketRepository.findById(ticketId);
  if (!ticket) {
    return { status: 404, error: "Ticket not found" };
  }

  if (!ticket.assignedTo) {
    return { status: 409, error: "Ticket has not been assigned" };
  }

  const currentAssignment = ticket.assignments.at(-1);
  if (
    !currentAssignment ||
    currentAssignment.employeeId.toString() !== employee._id.toString()
  ) {
    return { status: 403, error: "Only the assigned employee can change status" };
  }

  const nextStatus = {
    open: "in_progress",
    in_progress: "closed",
  }[ticket.status];

  if (status !== nextStatus) {
    return { status: 400, error: "Invalid ticket status transition" };
  }

  const updatedTicket = await ticketRepository.updateStatus(
    ticketId,
    employee.name,
    ticket.status,
    status,
  );

  if (!updatedTicket) {
    return { status: 409, error: "Ticket status changed; please retry" };
  }

  return { ticket: updatedTicket };
}

export default {
  getAllTickets,
  getTicketById,
  createTicket,
  assignTicket,
  changeTicketStatus,
};
