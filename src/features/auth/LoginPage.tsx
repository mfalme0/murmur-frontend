/**
 * Login Page
 * Authentication form with email or username and password.
 */

import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../services/auth/auth-service';
import { useToast } from '../../components/feedback/Toaster';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { LogoIcon } from '../../components/layout/ApplicationShell';

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, isLoading, error: authError, clearError } = useAuthStore();
  const { error } = useToast();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [formError, setFormError] = useState('');

  const from = (location.state as { from?: Location })?.from?.pathname || '/';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    setFormError('');

    if (!identifier || !password) {
      setFormError('Please enter your email or username and password');
      return;
    }

    try {
      await login({ identifier, password });
      navigate(from, { replace: true });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Login failed';
      setFormError(message);
      error(message);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--color-background)] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <LogoIcon className="w-10 h-10" />
          <span className="text-2xl font-semibold text-[var(--color-text-primary)]">Murmur</span>
        </div>

        {/* Card */}
        <div className="surface p-8">
          <h1 className="text-2xl font-semibold text-[var(--color-text-primary)] mb-2">Welcome back</h1>
          <p className="text-[var(--color-text-secondary)] mb-6">Sign in to your account</p>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {(authError || formError) && (
              <div className="p-3 rounded-lg bg-[var(--color-danger)]/10 border border-[var(--color-danger)] text-[var(--color-danger)] text-sm" role="alert">
                {formError || authError}
              </div>
            )}

            <Input
              label="Email or username"
              type="text"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="you@example.com or username"
              autoComplete="username"
              required
              disabled={isLoading}
            />

            <Input
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="current-password"
              required
              disabled={isLoading}
            />

            <Button type="submit" variant="primary" className="w-full" loading={isLoading}>
              Sign in
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-[var(--color-text-secondary)]">
            Don't have an account?{' '}
            <Link to="/register" className="link">Sign up</Link>
          </p>
        </div>

        <p className="mt-6 text-center text-xs text-[var(--color-text-muted)]">
          A little less noise.
        </p>
      </div>
    </div>
  );
}
