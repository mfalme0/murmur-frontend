/**
 * Register Page
 * Account creation form.
 */

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useToast } from '../../components/feedback/Toaster';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { LogoIcon } from '../../components/layout/ApplicationShell';

export function RegisterPage() {
  const navigate = useNavigate();
  const { error } = useToast();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [formError, setFormError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!identifier || !password) {
      setFormError('Please fill in all fields');
      return;
    }

    if (password !== confirmPassword) {
      setFormError('Passwords do not match');
      return;
    }

    if (password.length < 8) {
      setFormError('Password must be at least 8 characters');
      return;
    }

    setIsLoading(true);

    // Note: Registration endpoint not in API spec yet
    // This is a placeholder - would need backend support
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setIsLoading(false);
    error('Registration not yet implemented. Backend endpoint needed.');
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
          <h1 className="text-2xl font-semibold text-[var(--color-text-primary)] mb-2">Create an account</h1>
          <p className="text-[var(--color-text-secondary)] mb-6">Join the conversation</p>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {formError && (
              <div className="p-3 rounded-lg bg-[var(--color-danger)]/10 border border-[var(--color-danger)] text-[var(--color-danger)] text-sm" role="alert">
                {formError}
              </div>
            )}

            <Input
              label="Email"
              type="email"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
              required
              disabled={isLoading}
            />

            <Input
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="new-password"
              required
              disabled={isLoading}
              helperText="At least 8 characters"
            />

            <Input
              label="Confirm Password"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="new-password"
              required
              disabled={isLoading}
            />

            <Button type="submit" variant="primary" className="w-full" loading={isLoading}>
              Create account
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-[var(--color-text-secondary)]">
            Already have an account?{' '}
            <Link to="/login" className="link">Sign in</Link>
          </p>
        </div>

        <p className="mt-6 text-center text-xs text-[var(--color-text-muted)]">
          A little less noise.
        </p>
      </div>
    </div>
  );
}