
import './RegisterForm.css';
import { useState } from 'react';

function EyeIcon({ visible }) {
  return visible ? (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none"
      stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true">
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none"
      stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true">
      <path d="m3 3 18 18" />
      <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
      <path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c6.4 0 10 7 10 7a16 16 0 0 1-3.1 4.1" />
      <path d="M6.2 6.2C3.5 8.1 2 12 2 12s3.6 7 10 7c1.3 0 2.5-.3 3.6-.8" />
    </svg>
  );
}

function RegisterForm({ heading, subtitle }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function handleSubmit(event) {
    event.preventDefault();

    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = 'Please enter your full name';
    }

    if (!email.trim()) {
      newErrors.email = 'Please enter your email address';
    } else if (!emailPattern.test(email.trim())) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!password) {
      newErrors.password = 'Please enter a password';
    } else if (password.length < 8) {
      newErrors.password = 'Password must contain at least 8 characters';
    } else if (!/[A-Z]/.test(password)) {
      newErrors.password = 'Include at least one uppercase letter';
    } else if (!/[a-z]/.test(password)) {
      newErrors.password = 'Include at least one lowercase letter';
    } else if (!/[0-9]/.test(password)) {
      newErrors.password = 'Include at least one number';
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    // Backend API integration will be added next.
    console.log('Frontend validation successful');
  }

  return (
    <section className="register-section">
      <div className="register-card">

        <div className="form-heading">
          <h1>{heading}</h1>
          <p className="register-subtitle">{subtitle}</p>
        </div>

        <form onSubmit={handleSubmit} noValidate>

          {/* Full name */}
          <div className="form-field">
            <label htmlFor="name">Full name</label>

            <input
              id="name"
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                setErrors((prev) => ({ ...prev, name: '' }));
              }}
              autoComplete="name"
              required
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'name-error' : undefined}
            />

            {errors.name && (
              <p id="name-error" className="error-message" role="alert">
                {errors.name}
              </p>
            )}
          </div>

          {/* Email */}
          <div className="form-field">
            <label htmlFor="email">Email address</label>

            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setErrors((prev) => ({ ...prev, email: '' }));
              }}
              autoComplete="email"
              required
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'email-error' : undefined}
            />

            {errors.email && (
              <p id="email-error" className="error-message" role="alert">
                {errors.email}
              </p>
            )}
          </div>

          {/* Password */}
          <div className="form-field">
            <label htmlFor="password">Password</label>

            <div className="password-wrapper">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Create a password"
                value={password}
                onChange={(event) => {
                  const updatedPassword = event.target.value;
                  setPassword(updatedPassword);

                  setErrors((prev) => ({
                    ...prev,
                    password: '',
                    confirmPassword:
                      confirmPassword &&
                      updatedPassword !== confirmPassword
                        ? 'Passwords do not match'
                        : ''
                  }));
                }}
                autoComplete="new-password"
                required
                aria-invalid={Boolean(errors.password)}
                aria-describedby={
                  errors.password ? 'password-error' : undefined
                }
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                aria-pressed={showPassword}
              >
                <EyeIcon visible={showPassword} />
              </button>
            </div>

            {errors.password && (
              <p id="password-error" className="error-message" role="alert">
                {errors.password}
              </p>
            )}
          </div>

          {/* Confirm password */}
          <div className="form-field">
            <label htmlFor="confirmPassword">Confirm password</label>

            <div className="password-wrapper">
              <input
                id="confirmPassword"
                type={showConfirmPassword ? 'text' : 'password'}
                placeholder="Re-enter your password"
                value={confirmPassword}
                onChange={(event) => {
                  const updatedConfirmPassword = event.target.value;
                  setConfirmPassword(updatedConfirmPassword);

                  setErrors((prev) => ({
                    ...prev,
                    confirmPassword:
                      updatedConfirmPassword &&
                      password !== updatedConfirmPassword
                        ? 'Passwords do not match'
                        : ''
                  }));
                }}
                autoComplete="new-password"
                required
                aria-invalid={Boolean(errors.confirmPassword)}
                aria-describedby={
                  errors.confirmPassword
                    ? 'confirmPassword-error'
                    : undefined
                }
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() =>
                  setShowConfirmPassword((prev) => !prev)
                }
                aria-label={
                  showConfirmPassword
                    ? 'Hide confirm password'
                    : 'Show confirm password'
                }
                aria-pressed={showConfirmPassword}
              >
                <EyeIcon visible={showConfirmPassword} />
              </button>
            </div>

            {errors.confirmPassword && (
              <p
                id="confirmPassword-error"
                className="error-message"
                role="alert"
              >
                {errors.confirmPassword}
              </p>
            )}
          </div>

          <button type="submit" className="submit-button">
            Create account
            <span aria-hidden="true">→</span>
          </button>

        </form>

        <div className="form-divider">
          <span>Already part of the community?</span>
        </div>

        <p className="login-link">
          Have an account? <a href="/login">Sign in</a>
        </p>

        <p className="form-terms">
          By creating an account, you agree to our Terms of Service
          and Privacy Policy.
        </p>

      </div>
    </section>
  );
}

export default RegisterForm;
