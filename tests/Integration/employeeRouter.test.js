import { afterAll, beforeAll, describe, expect, it } from "vitest";
import request from "supertest";
import mongoose from "mongoose";
import app from "../../src/app.js";
import connectDB from "../../src/config/db.js";
import Employee from "../../src/models/Employee.js";
import Ticket from "../../src/models/Ticket.js";

beforeAll(async () => {
  await connectDB();
});

afterAll(async () => {
  await mongoose.disconnect();
});

async function createEmployee() {
  return Employee.create({ name: `Test employee ${new mongoose.Types.ObjectId()}` });
}

async function createFreeTicket() {
  return Ticket.create({ title: `Test ticket ${new mongoose.Types.ObjectId()}` });
}

async function assignTicket(ticket, employee) {
  return request(app)
    .post("/api/assignments")
    .send({ ticketId: ticket._id.toString(), employeeId: employee._id.toString() });
}

describe("Employee and ticket assignment API", () => {
  it("gets support tickets", async () => {
    // Arrange
    const ticket = await createFreeTicket();

    // Act
    const response = await request(app).get("/api/tickets");

    // Assert
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.some((item) => item._id === ticket.id)).toBe(true);
  });

  it("assigns a free ticket", async () => {
    // Arrange
    const employee = await createEmployee();
    const ticket = await createFreeTicket();

    // Act
    const response = await assignTicket(ticket, employee);

    // Assert
    expect(response.status).toBe(201);
    expect(response.body.assignedTo).toBe(employee.name);
  });

  it("rejects assignment of an already assigned ticket", async () => {
    // Arrange
    const employee = await createEmployee();
    const ticket = await createFreeTicket();
    await assignTicket(ticket, employee);
    const anotherEmployee = await createEmployee();

    // Act
    const response = await assignTicket(ticket, anotherEmployee);

    // Assert
    expect(response.status).toBe(409);
  });

  it("rejects invalid assignment details", async () => {
    // Arrange
    const employee = await createEmployee();
    const ticket = await createFreeTicket();

    // Act
    const response = await request(app)
      .post("/api/assignments")
      .send({ ticketId: ticket.id, employeeId: "" });

    // Assert
    expect(response.status).toBe(400);
    expect(response.body.error).toBeTruthy();
  });

  it("allows only one of two simultaneous assignments", async () => {
    // Arrange
    const employee = await createEmployee();
    const ticket = await createFreeTicket();

    // Act
    const responses = await Promise.all([
      assignTicket(ticket, employee),
      assignTicket(ticket, employee),
    ]);

    // Assert
    expect(responses.filter((response) => response.status === 201)).toHaveLength(1);
    expect(responses.filter((response) => response.status === 409)).toHaveLength(1);
  });

  it("updates an assigned ticket status", async () => {
    // Arrange
    const employee = await createEmployee();
    const ticket = await createFreeTicket();
    await assignTicket(ticket, employee);

    // Act
    const response = await request(app)
      .patch(`/api/tickets/${ticket.id}/status`)
      .send({ employeeId: employee.id, status: "in_progress" });

    // Assert
    expect(response.status).toBe(200);
    expect(response.body.status).toBe("in_progress");
  });

  it("closes an assigned ticket", async () => {
    // Arrange
    const employee = await createEmployee();
    const ticket = await createFreeTicket();
    await assignTicket(ticket, employee);
    await request(app)
      .patch(`/api/tickets/${ticket.id}/status`)
      .send({ employeeId: employee.id, status: "in_progress" });

    // Act
    const response = await request(app)
      .patch(`/api/tickets/${ticket.id}/status`)
      .send({ employeeId: employee.id, status: "closed" });

    // Assert
    expect(response.status).toBe(200);
    expect(response.body.status).toBe("closed");
  });
});
