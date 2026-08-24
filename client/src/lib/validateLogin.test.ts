import {
  EMAIL_ERROR,
  PASSWORD_ERROR,
  validateLogin,
} from './validateLogin';

describe('validateLogin', () => {
  it('rejects a missing email and password together', () => {
    expect(validateLogin({ email: '', password: '' })).toEqual({
      email: EMAIL_ERROR,
      password: PASSWORD_ERROR,
    });
  });

  it('rejects whitespace-only email', () => {
    expect(validateLogin({ email: '   ', password: 'password123' })).toEqual({
      email: EMAIL_ERROR,
    });
  });

  it('rejects an invalid email format', () => {
    expect(validateLogin({ email: 'not-an-email', password: 'password123' })).toEqual({
      email: EMAIL_ERROR,
    });
  });

  it('rejects email with surrounding whitespace even if otherwise valid', () => {
    expect(validateLogin({ email: ' user@example.com ', password: 'password123' })).toEqual({
      email: EMAIL_ERROR,
    });
  });

  it('rejects a missing password', () => {
    expect(validateLogin({ email: 'user@example.com', password: '' })).toEqual({
      password: PASSWORD_ERROR,
    });
  });

  it('rejects a whitespace-only password', () => {
    expect(validateLogin({ email: 'user@example.com', password: ' \t ' })).toEqual({
      password: PASSWORD_ERROR,
    });
  });

  it('returns no errors for valid credentials', () => {
    expect(validateLogin({ email: 'user@example.com', password: 'password123' })).toEqual({});
  });
});
