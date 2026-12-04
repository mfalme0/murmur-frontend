import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { api } from '../../services/api/api-client';
import { useAuthStore } from '../../services/auth/auth-service';
import { useToast } from '../../components/feedback/Toaster';

type Theme = 'dark' | 'light' | 'system';
const THEME_KEY = 'murmur_theme';

function readTheme(): Theme {
  const value = localStorage.getItem(THEME_KEY);
  return value === 'light' || value === 'system' ? value : 'dark';
}

function applyTheme(theme: Theme) {
  const isLight = theme === 'light' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: light)').matches);
  document.documentElement.dataset.theme = isLight ? 'light' : 'dark';
}

export function SettingsPage() {
  const { user, logout } = useAuthStore();
  const { success, error } = useToast();
  const queryClient = useQueryClient();
  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = readTheme();
    applyTheme(savedTheme);
    return savedTheme;
  });
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const sessions = useQuery({ queryKey: ['sessions'], queryFn: api.auth.sessions });

  const changePassword = useMutation({
    mutationFn: () => api.auth.changePassword({ current_password: currentPassword, new_password: newPassword }),
    onSuccess: () => { setCurrentPassword(''); setNewPassword(''); success('Password changed.'); },
    onError: (cause) => error(cause instanceof Error ? cause.message : 'Could not change password.'),
  });
  const revokeSession = useMutation({
    mutationFn: (id: string) => api.auth.revokeSession(id),
    onSuccess: () => { void queryClient.invalidateQueries({ queryKey: ['sessions'] }); success('Session revoked.'); },
    onError: (cause) => error(cause instanceof Error ? cause.message : 'Could not revoke session.'),
  });
  const selectTheme = (nextTheme: Theme) => {
    setTheme(nextTheme);
    localStorage.setItem(THEME_KEY, nextTheme);
    applyTheme(nextTheme);
  };

  const submitPassword = (event: React.FormEvent) => {
    event.preventDefault();
    if (!currentPassword || !newPassword) return;
    changePassword.mutate();
  };

  return (
    <main className="mx-auto max-w-2xl px-4 py-6">
      <h1 className="text-2xl font-semibold text-[var(--color-text-primary)]">Settings</h1>
      <p className="mt-1 text-sm text-[var(--color-text-secondary)]">Account controls for {user?.email ?? 'your account'}.</p>

      <section className="surface mt-6 p-5" aria-labelledby="appearance-title">
        <h2 id="appearance-title" className="text-lg font-semibold">Appearance</h2>
        <p className="mt-1 text-sm text-[var(--color-text-secondary)]">Choose a theme for this browser.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {(['dark', 'light', 'system'] as const).map((option) => (
            <button key={option} type="button" aria-pressed={theme === option} onClick={() => selectTheme(option)} className={`btn btn-secondary capitalize ${theme === option ? 'ring-2 ring-[var(--color-accent)]' : ''}`}>
              {option}
            </button>
          ))}
        </div>
      </section>

      <section className="surface mt-5 p-5" aria-labelledby="password-title">
        <h2 id="password-title" className="text-lg font-semibold">Change password</h2>
        <form onSubmit={submitPassword} className="mt-4 space-y-4">
          <Input label="Current password" type="password" autoComplete="current-password" value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)} required />
          <Input label="New password" type="password" autoComplete="new-password" value={newPassword} onChange={(event) => setNewPassword(event.target.value)} required />
          <Button type="submit" loading={changePassword.isPending} disabled={!currentPassword || !newPassword}>Update password</Button>
        </form>
      </section>

      <section className="surface mt-5 p-5" aria-labelledby="sessions-title">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div><h2 id="sessions-title" className="text-lg font-semibold">Sessions</h2><p className="mt-1 text-sm text-[var(--color-text-secondary)]">Review active sign-ins to your account.</p></div>
          <Button variant="secondary" onClick={async () => { await logout(true); }}>Sign out all sessions</Button>
        </div>
        {sessions.isPending && <p className="mt-4 text-sm text-[var(--color-text-secondary)]" role="status">Loading sessions…</p>}
        {sessions.isError && <div className="mt-4" role="alert"><p className="text-sm text-[var(--color-danger)]">Sessions could not be loaded.</p><Button className="mt-2" size="sm" variant="ghost" onClick={() => void sessions.refetch()}>Try again</Button></div>}
        {sessions.data?.sessions.length === 0 && <p className="mt-4 text-sm text-[var(--color-text-muted)]">No sessions were returned.</p>}
        <ul className="mt-4 divide-y divide-[var(--color-border)]">
          {sessions.data?.sessions.map((session) => (
            <li key={session.id} className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
              <div className="min-w-0"><p className="font-medium">{session.device_name}{session.current ? ' · Current' : ''}</p><p className="text-xs text-[var(--color-text-muted)]">Last used {new Date(session.last_used_at).toLocaleString()}</p></div>
              {!session.current && <Button size="sm" variant="ghost" loading={revokeSession.isPending && revokeSession.variables === session.id} disabled={revokeSession.isPending} onClick={() => revokeSession.mutate(session.id)}>Revoke</Button>}
            </li>
          ))}
        </ul>
      </section>
      <p className="mt-5 text-xs text-[var(--color-text-muted)]">Profile editing, privacy controls, and notification preferences are not provided by the current API.</p>
    </main>
  );
}
