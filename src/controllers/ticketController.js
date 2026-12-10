import ticketService from "../services/ticketService.js";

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

export default { getAllTickets, getTicketById, createTicket };
