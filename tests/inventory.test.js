const request = require('supertest');
const app = require('../src/index');

describe('GET /api/inventory/alerts', () => {
  it('returns alerts array', async () => {
    const res = await request(app).get('/api/inventory/alerts');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.alerts)).toBe(true);
  });

  it('rejects invalid threshold', async () => {
    const res = await request(app).get('/api/inventory/alerts?threshold=99999');
    expect(res.status).toBe(400);
  });
});
