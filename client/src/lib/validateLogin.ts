export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const EMAIL_ERROR = 'Enter a valid email address.';
export const PASSWORD_ERROR = 'Enter your password.';

export type LoginFields = {
  email: string;
  password: string;
};

export type LoginFieldErrors = {
  email?: string;
  password?: string;
};

export function validateLogin({ email, password }: LoginFields): LoginFieldErrors {
  const errors: LoginFieldErrors = {};

  if (email.trim() === '' || !EMAIL_REGEX.test(email)) {
    errors.email = EMAIL_ERROR;
  }

  if (password.trim() === '') {
    errors.password = PASSWORD_ERROR;
  }

  return errors;
}

export function hasFieldErrors(errors: LoginFieldErrors): boolean {
  return Boolean(errors.email || errors.password);
}
