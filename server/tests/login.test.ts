import request from 'supertest';
import app from '../src/index';

const AUTH_ERROR = 'Incorrect email or password.';

describe('POST /api/login', () => {
  it('rejects a missing email with a generic error', async () => {
    const response = await request(app).post('/api/login').send({ password: 'password123' });

    expect(response.status).toBe(401);
    expect(response.body).toEqual({ message: AUTH_ERROR });
  });

  it('rejects an invalid email format with a generic error', async () => {
    const response = await request(app)
      .post('/api/login')
      .send({ email: 'not-an-email', password: 'password123' });

    expect(response.status).toBe(401);
    expect(response.body).toEqual({ message: AUTH_ERROR });
  });

  it('rejects a whitespace-only email with a generic error', async () => {
    const response = await request(app)
      .post('/api/login')
      .send({ email: '   ', password: 'password123' });

    expect(response.status).toBe(401);
    expect(response.body).toEqual({ message: AUTH_ERROR });
  });

  it('rejects a missing password with a generic error', async () => {
    const response = await request(app).post('/api/login').send({ email: 'user@example.com' });

    expect(response.status).toBe(401);
    expect(response.body).toEqual({ message: AUTH_ERROR });
  });

  it('rejects an empty password with a generic error', async () => {
    const response = await request(app)
      .post('/api/login')
      .send({ email: 'user@example.com', password: '' });

    expect(response.status).toBe(401);
    expect(response.body).toEqual({ message: AUTH_ERROR });
  });

  it('rejects a whitespace-only password with a generic error', async () => {
    const response = await request(app)
      .post('/api/login')
      .send({ email: 'user@example.com', password: '   ' });

    expect(response.status).toBe(401);
    expect(response.body).toEqual({ message: AUTH_ERROR });
  });

  it('never indicates which field was wrong', async () => {
    const emailFailure = await request(app)
      .post('/api/login')
      .send({ email: 'bad', password: 'password123' });
    const passwordFailure = await request(app)
      .post('/api/login')
      .send({ email: 'user@example.com', password: '' });

    expect(emailFailure.body.message).toBe(AUTH_ERROR);
    expect(passwordFailure.body.message).toBe(AUTH_ERROR);
    expect(emailFailure.body.message).toBe(passwordFailure.body.message);
  });

  it('rejects unknown credentials with a generic error', async () => {
    const response = await request(app)
      .post('/api/login')
      .send({ email: 'other@example.com', password: 'password123' });

    expect(response.status).toBe(401);
    expect(response.body).toEqual({ message: AUTH_ERROR });
  });

  it('accepts valid credentials', async () => {
    const response = await request(app)
      .post('/api/login')
      .send({ email: 'test@example.com', password: 'password123' });

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ message: 'Login successful' });
  });
});
