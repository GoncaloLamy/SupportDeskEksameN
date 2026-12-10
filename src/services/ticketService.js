import ticketRepository from "../repositories/ticketRepository.js";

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

export default { getAllTickets, getTicketById, createTicket };
