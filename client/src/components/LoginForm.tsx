import { useRef, useState, type FormEvent } from 'react';
import { hasFieldErrors, validateLogin, type LoginFieldErrors } from '../lib/validateLogin';
import './LoginForm.css';

const AUTH_ERROR = 'Incorrect email or password.';
const NETWORK_ERROR = 'Something went wrong. Try again.';

export function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [keepSignedIn, setKeepSignedIn] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<LoginFieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const submittingRef = useRef(false);

  const liveMessage = [fieldErrors.email, fieldErrors.password, formError]
    .filter(Boolean)
    .join(' ');

  function focusFirstInvalid(errors: LoginFieldErrors) {
    if (errors.email) {
      emailRef.current?.focus();
      return;
    }
    if (errors.password) {
      passwordRef.current?.focus();
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submittingRef.current) {
      return;
    }

    setFormError(null);
    setSuccess(false);

    const errors = validateLogin({ email, password });
    setFieldErrors(errors);

    if (hasFieldErrors(errors)) {
      focusFirstInvalid(errors);
      return;
    }

    submittingRef.current = true;
    setSubmitting(true);

    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, keepSignedIn }),
      });

      let data: { message?: string } = {};
      try {
        data = (await response.json()) as { message?: string };
      } catch {
        setFormError(NETWORK_ERROR);
        return;
      }

      if (!response.ok) {
        setFormError(response.status === 401 ? (data.message ?? AUTH_ERROR) : NETWORK_ERROR);
        return;
      }

      setSuccess(true);
    } catch {
      setFormError(NETWORK_ERROR);
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  }

  return (
    <form className="login-form" onSubmit={handleSubmit} noValidate aria-busy={submitting}>
      <h1 className="login-form__title">Sign in to Arcline</h1>
      <p className="login-form__subtitle">Enter your email and password to continue.</p>

      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {liveMessage}
      </div>

      {formError ? (
        <p id="login-form-error" className="login-form__banner" role="alert">
          {formError}
        </p>
      ) : null}

      {success ? (
        <p className="login-form__banner login-form__banner--success" role="status">
          Login successful
        </p>
      ) : null}

      <div className="login-form__field">
        <label htmlFor="email">Email</label>
        <input
          ref={emailRef}
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          disabled={submitting}
          aria-invalid={Boolean(fieldErrors.email)}
          aria-describedby={fieldErrors.email ? 'email-error' : undefined}
        />
        {fieldErrors.email ? (
          <p id="email-error" className="login-form__error">
            {fieldErrors.email}
          </p>
        ) : null}
      </div>

      <div className="login-form__field">
        <label htmlFor="password">Password</label>
        <div className="login-form__password-row">
          <input
            ref={passwordRef}
            id="password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            disabled={submitting}
            aria-invalid={Boolean(fieldErrors.password)}
            aria-describedby={fieldErrors.password ? 'password-error' : undefined}
          />
          <button
            type="button"
            className="login-form__toggle"
            onClick={() => setShowPassword((visible) => !visible)}
            disabled={submitting}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            aria-pressed={showPassword}
          >
            {showPassword ? 'Hide' : 'Show'}
          </button>
        </div>
        {fieldErrors.password ? (
          <p id="password-error" className="login-form__error">
            {fieldErrors.password}
          </p>
        ) : null}
      </div>

      <div className="login-form__row">
        <label className="login-form__checkbox" htmlFor="keep-signed-in">
          <input
            id="keep-signed-in"
            name="keepSignedIn"
            type="checkbox"
            checked={keepSignedIn}
            onChange={(event) => setKeepSignedIn(event.target.checked)}
            disabled={submitting}
          />
          Keep me signed in
        </label>
        <a className="login-form__forgot" href="/forgot-password">
          Forgot password?
        </a>
      </div>

      <button type="submit" className="login-form__submit" disabled={submitting}>
        {submitting ? (
          <>
            <span className="login-form__spinner" aria-hidden="true" />
            Signing in…
          </>
        ) : (
          'Sign in'
        )}
      </button>
    </form>
  );
}
