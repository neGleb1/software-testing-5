import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../index';

describe('GET /api/dogs/random', () => {
    it('1) should return a random dog image', async () => {
        const res = await request(app).get('/api/dogs/random');

        expect(res.status).toBe(200);
        expect(res.body.success).toBe(true);
        expect(res.body.data).toBeDefined();
        expect(res.body.data.imageUrl).toBeDefined();
        expect(typeof res.body.data.imageUrl).toBe('string');
    });
});

describe('Invalid routes', () => {
    it('2) should return 404 and correct error message for invalid route', async () => {
        const res = await request(app).get('/api/dogs/invalid');

        expect(res.status).toBe(404);
        expect(res.body.error).toBeDefined();
        expect(res.body.error).toBe('Route not found');
    });
});
