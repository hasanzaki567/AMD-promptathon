const request = require('supertest');
const app = require('../src/index');

describe('POST /api/recommend', () => {
  it('returns 400 when preferences missing', async () => {
    const res = await request(app).post('/api/recommend').send({});
    expect(res.status).toBe(400);
  });

  it('returns 400 when preferences is not object', async () => {
    const res = await request(app).post('/api/recommend').send({ preferences: 'phones' });
    expect(res.status).toBe(400);
  });
});
