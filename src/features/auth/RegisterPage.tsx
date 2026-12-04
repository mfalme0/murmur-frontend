import { Link } from 'react-router-dom';
import { LogoIcon } from '../../components/layout/ApplicationShell';

export function RegisterPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[var(--color-background)] p-4">
      <section className="w-full max-w-md">
        <div className="mb-8 flex items-center justify-center gap-2">
          <LogoIcon className="h-10 w-10" />
          <span className="text-2xl font-semibold text-[var(--color-text-primary)]">Murmur</span>
        </div>
        <div className="surface p-8">
          <h1 className="text-2xl font-semibold text-[var(--color-text-primary)]">Registration isn’t available yet</h1>
          <p className="mt-3 text-[var(--color-text-secondary)]">
            The connected service does not provide an account creation endpoint. Sign in if you already have an account.
          </p>
          <Link to="/login" className="btn btn-primary mt-6 w-full">Go to sign in</Link>
        </div>
        <p className="mt-6 text-center text-xs text-[var(--color-text-muted)]">A little less noise.</p>
      </section>
    </main>
  );
}
