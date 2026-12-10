import { Router } from "express";
import { getRoot } from "../controllers/controller.js";
import ticketController from "../controllers/ticketController.js";
import validateId from "../middleware/validateId.js";

const router = Router();

router.get("/", getRoot);

router.get("/api/tickets", ticketController.getAllTickets);
router.get("/api/tickets/:id", validateId, ticketController.getTicketById);
router.post("/api/tickets/create", ticketController.createTicket);
router.post("/api/create/tickets", ticketController.createTicket);

export default router;