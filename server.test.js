const request = require('supertest');
const app = require('./server');

describe('Mini Academy API', () => {
  it('GET / should return running message', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe('Mini Academy API is running');
  });

  it('GET /api/courses should return list of courses', async () => {
    const res = await request(app).get('/api/courses');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('POST /api/auth/register should create a user', async () => {
    const username = `testuser${Date.now()}`;
    const res = await request(app)
      .post('/api/auth/register')
      .send({ username, password: '123456' });

    expect(res.statusCode).toBe(201);
    expect(res.body.message).toBe('User registered successfully');
  });
});
