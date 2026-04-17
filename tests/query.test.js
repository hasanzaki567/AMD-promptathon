const request = require('supertest');
const app = require('../src/index');

describe('POST /api/query', () => {
  it('returns 400 for empty question', async () => {
    const res = await request(app).post('/api/query').send({ question: '' });
    expect(res.status).toBe(400);
  });

  it('returns 400 for question over 500 chars', async () => {
    const res = await request(app).post('/api/query').send({ question: 'a'.repeat(501) });
    expect(res.status).toBe(400);
  });
});
