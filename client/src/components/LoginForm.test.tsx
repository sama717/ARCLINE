import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LoginForm } from './LoginForm';
import { EMAIL_ERROR, PASSWORD_ERROR } from '../lib/validateLogin';

function mockFetch(impl: typeof fetch) {
  global.fetch = impl;
}

describe('LoginForm', () => {
  beforeEach(() => {
    mockFetch(jest.fn());
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  it('shows all field errors on submit, not just the first', async () => {
    const user = userEvent.setup();
    render(<LoginForm />);

    await user.click(screen.getByRole('button', { name: 'Sign in' }));

    expect(screen.getByText(EMAIL_ERROR)).toBeInTheDocument();
    expect(screen.getByText(PASSWORD_ERROR)).toBeInTheDocument();
    expect(global.fetch).not.toHaveBeenCalled();
  });

  it('links field errors with aria-describedby', async () => {
    const user = userEvent.setup();
    render(<LoginForm />);

    await user.click(screen.getByRole('button', { name: 'Sign in' }));

    expect(screen.getByLabelText('Email')).toHaveAttribute('aria-describedby', 'email-error');
    expect(screen.getByLabelText('Password')).toHaveAttribute('aria-describedby', 'password-error');
    expect(document.getElementById('email-error')).toHaveTextContent(EMAIL_ERROR);
    expect(document.getElementById('password-error')).toHaveTextContent(PASSWORD_ERROR);
  });

  it('announces errors in an aria-live region', async () => {
    const user = userEvent.setup();
    render(<LoginForm />);

    await user.click(screen.getByRole('button', { name: 'Sign in' }));

    const liveRegion = document.querySelector('[aria-live="polite"]');
    expect(liveRegion).toHaveTextContent(EMAIL_ERROR);
    expect(liveRegion).toHaveTextContent(PASSWORD_ERROR);
  });

  it('moves focus to the first invalid field after a failed submit', async () => {
    const user = userEvent.setup();
    render(<LoginForm />);

    await user.click(screen.getByRole('button', { name: 'Sign in' }));

    expect(screen.getByLabelText('Email')).toHaveFocus();
  });

  it('moves focus to the password field when only the password is invalid', async () => {
    const user = userEvent.setup();
    render(<LoginForm />);

    await user.type(screen.getByLabelText('Email'), 'user@example.com');
    await user.click(screen.getByRole('button', { name: 'Sign in' }));

    expect(screen.getByLabelText('Password')).toHaveFocus();
    expect(document.getElementById('email-error')).toBeNull();
    expect(document.getElementById('password-error')).toHaveTextContent(PASSWORD_ERROR);
  });

  it('toggles password visibility with an accessible button', async () => {
    const user = userEvent.setup();
    render(<LoginForm />);

    const password = screen.getByLabelText('Password');
    expect(password).toHaveAttribute('type', 'password');

    const toggle = screen.getByRole('button', { name: 'Show password' });
    await user.click(toggle);

    expect(password).toHaveAttribute('type', 'text');
    expect(screen.getByRole('button', { name: 'Hide password' })).toBeInTheDocument();
  });

  it('submits when the Enter key is pressed in a field', async () => {
    const user = userEvent.setup();
    mockFetch(
      jest.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: async () => ({ message: 'Login successful' }),
      }),
    );

    render(<LoginForm />);

    await user.type(screen.getByLabelText('Email'), 'test@example.com');
    await user.type(screen.getByLabelText('Password'), 'password123{Enter}');

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledTimes(1);
    });
  });

  it('disables inputs, shows a spinner, and prevents double-submit while submitting', async () => {
    const user = userEvent.setup();
    let resolveRequest: (value: unknown) => void = () => undefined;
    mockFetch(
      jest.fn(
        () =>
          new Promise((resolve) => {
            resolveRequest = resolve;
          }),
      ),
    );

    render(<LoginForm />);

    await user.type(screen.getByLabelText('Email'), 'test@example.com');
    await user.type(screen.getByLabelText('Password'), 'password123');
    await user.click(screen.getByRole('button', { name: 'Sign in' }));

    expect(screen.getByLabelText('Email')).toBeDisabled();
    expect(screen.getByLabelText('Password')).toBeDisabled();
    expect(screen.getByLabelText('Keep me signed in')).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Show password' })).toBeDisabled();
    expect(screen.getByRole('button', { name: /Signing in/ })).toBeDisabled();
    expect(document.querySelector('.login-form__spinner')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Signing in/ }));
    expect(global.fetch).toHaveBeenCalledTimes(1);

    resolveRequest({
      ok: true,
      status: 200,
      json: async () => ({ message: 'Login successful' }),
    });

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Sign in' })).toBeEnabled();
    });
  });

  it('shows a generic auth error when credentials are rejected', async () => {
    const user = userEvent.setup();
    mockFetch(
      jest.fn().mockResolvedValue({
        ok: false,
        status: 401,
        json: async () => ({ message: 'Incorrect email or password.' }),
      }),
    );

    render(<LoginForm />);

    await user.type(screen.getByLabelText('Email'), 'test@example.com');
    await user.type(screen.getByLabelText('Password'), 'wrong-password');
    await user.click(screen.getByRole('button', { name: 'Sign in' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Incorrect email or password.');
  });

  it('shows a network error when the request fails', async () => {
    const user = userEvent.setup();
    mockFetch(jest.fn().mockRejectedValue(new Error('network down')));

    render(<LoginForm />);

    await user.type(screen.getByLabelText('Email'), 'test@example.com');
    await user.type(screen.getByLabelText('Password'), 'password123');
    await user.click(screen.getByRole('button', { name: 'Sign in' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Something went wrong. Try again.');
  });
});
