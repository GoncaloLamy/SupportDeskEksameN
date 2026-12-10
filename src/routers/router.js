import { Router } from "express";
import { getRoot } from "../controllers/controller.js";
import ticketController from "../controllers/ticketController.js";
import validateId from "../middleware/validateId.js";
import employeeController from "../controllers/employeeController.js";

const router = Router();

router.get("/", getRoot);

router.get("/api/tickets", ticketController.getAllTickets);
router.get("/api/tickets/:id", validateId, ticketController.getTicketById);
router.post("/api/tickets/create", ticketController.createTicket);
router.post("/api/assignments", ticketController.assignTicket);
router.patch(
  "/api/tickets/:id/status",
  validateId,
  ticketController.changeTicketStatus,
);
router.get("/api/employees", employeeController.getAllEmployees);

export default router;