import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '/src/app.js';

describe('SupportDesk API', () => {
    it('shows 3 tickets', async () => {
        // Arrange
        const response = await request(app).get('/api/tickets');

        // Assert
        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
        expect(response.body.length).toBeGreaterThanOrEqual(3);
    });
    it('each ticket has _id, status og assignedTo', async () => {
        // Act
        const response = await request(app).get('/api/tickets');

        // Assert
        expect(response.status).toBe(200);
        for (const ticket of response.body) {
            expect(ticket).toHaveProperty('_id');
            expect(ticket).toHaveProperty('status');
            expect(ticket).toHaveProperty('assignedTo');
        }
    });

    it('giver 200 for et ticket-id der findes', async () => {
        // Arrange
        const list = await request(app).get('/api/tickets');
        // Act
        const res = await request(app).get(`/api/tickets/${list.body[0]._id}`);
        // Assert
        expect(res.status).toBe(200);
    });

    it('giver 400 for et ugyldigt ticket-id', async () => {
        const res = await request(app).get('/api/tickets/abc');
        expect(res.status).toBe(400);
        expect(res.body.error).toBeTruthy();
    });


    it('afviser overtagelse med manglende oplysninger', async () => {
        // Arrange
        const res = await request(app)
            .post('/api/tickets/create')
            .send({ ticketId: 'test-id' }); // employeeId mangler

        // Assert
        expect(res.status).toBe(400);
        expect(res.body.error).toBeTruthy();
    });
});