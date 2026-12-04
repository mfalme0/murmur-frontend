/**
 * Settings Page
 * Account, appearance, privacy, and session settings.
 */

import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Avatar } from '../../components/ui/Avatar';
import { Badge } from '../../components/ui/Badge';
import { useAuthStore } from '../../services/auth/auth-service';
import { useToast } from '../../components/feedback/Toaster';

interface SettingsSection {
  id: string;
  label: string;
  icon: React.ReactNode;
}

const sections: SettingsSection[] = [
  { id: 'account', label: 'Account', icon: <AccountIcon /> },
  { id: 'appearance', label: 'Appearance', icon: <AppearanceIcon /> },
  { id: 'privacy', label: 'Privacy', icon: <PrivacyIcon /> },
  { id: 'notifications', label: 'Notifications', icon: <NotificationsIcon /> },
  { id: 'sessions', label: 'Sessions', icon: <SessionsIcon /> },
];

function AccountIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>;
}

function AppearanceIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>;
}

function PrivacyIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>;
}

function NotificationsIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>;
}

function SessionsIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>;
}

export function SettingsPage() {
  const { user } = useAuthStore();
  const { success, error } = useToast();
  const [activeSection, setActiveSection] = useState<'account' | 'appearance' | 'privacy' | 'notifications' | 'sessions'>('account');
  const [displayName, setDisplayName] = useState('');
  const [bio, setBio] = useState('');
  const [website, setWebsite] = useState('');

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-semibold text-[var(--color-text-primary)] mb-6">Settings</h1>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar Navigation */}
        <aside className="lg:w-48 flex-shrink-0">
          <nav className="surface p-2" aria-label="Settings sections">
            <ul role="list" className="space-y-1">
              {sections.map((section) => (
                <li key={section.id}>
                  <button
                    role="tab"
                    aria-selected={activeSection === section.id}
                    onClick={() => setActiveSection(section.id as typeof activeSection)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-left transition-colors ${
                      activeSection === section.id
                        ? 'bg-[var(--color-accent-muted)] text-[var(--color-accent)]'
                        : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-elevated)] hover:text-[var(--color-text-primary)]'
                    }`}
                  >
                    <span className="flex-shrink-0">{section.icon}</span>
                    <span>{section.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        {/* Content */}
        <div className="flex-1">
          {activeSection === 'account' && <AccountSettings user={user} onSave={() => success('Account saved')} />}
          {activeSection === 'appearance' && <AppearanceSettings />}
          {activeSection === 'privacy' && <PrivacySettings />}
          {activeSection === 'notifications' && <NotificationSettings />}
          {activeSection === 'sessions' && <SessionSettings />}
        </div>
      </div>
    </div>
  );
}

function AccountSettings({ user, onSave }: { user: { email: string } | null; onSave: () => void }) {
  const [displayName, setDisplayName] = useState('');
  const [bio, setBio] = useState('');
  const [website, setWebsite] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    setIsSaving(false);
    onSave();
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
          <CardDescription>Update your public profile information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <Avatar name={user?.email || 'User'} size="xl" />
            <div>
              <p className="font-medium text-[var(--color-text-primary)]">{user?.email?.split('@')[0] || 'User'}</p>
              <p className="text-[var(--color-text-muted)]">@{user?.email?.split('@')[0] || 'user'}</p>
            </div>
          </div>

          <Input
            label="Display name"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            placeholder="Your name"
            helperText="This is shown on your profile and posts"
          />

          <Input
            label="Website"
            type="url"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            placeholder="https://your-site.com"
            helperText="Your personal website or blog"
          />

          <div className="w-full">
            <label htmlFor="bio" className="block text-sm font-medium text-[var(--color-text-secondary)] mb-1.5">
              Bio
            </label>
            <textarea
              id="bio"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Tell people about yourself"
              rows={4}
              className="textarea"
            />
            <p className="mt-1.5 text-sm text-[var(--color-text-muted)]">Max 160 characters</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Account</CardTitle>
          <CardDescription>Email and password settings</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            label="Email"
            type="email"
            value={user?.email || ''}
            disabled
            helperText="Email cannot be changed at this time"
          />

          <div className="pt-4 border-t border-[var(--color-border)]">
            <NavLink to="/settings/password" className="btn btn-secondary">Change password</NavLink>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button type="submit" variant="primary" loading={isSaving}>
          Save changes
        </Button>
      </div>
    </form>
  );
}

function AppearanceSettings() {
  const [theme, setTheme] = useState<'system' | 'light' | 'dark'>('system');

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Theme</CardTitle>
          <CardDescription>Choose how Murmur looks</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <fieldset>
            <legend className="sr-only">Theme</legend>
            <div className="grid grid-cols-3 gap-3">
              {['system', 'light', 'dark'].map((t) => (
                <label key={t} className={`relative cursor-pointer ${theme === t ? 'ring-2 ring-[var(--color-accent)]' : ''}`}>
                  <input
                    type="radio"
                    name="theme"
                    value={t}
                    checked={theme === t}
                    onChange={() => setTheme(t as typeof theme)}
                    className="sr-only"
                  />
                  <div className={`surface p-4 rounded-lg text-center transition-all ${theme === t ? 'border-[var(--color-accent)]' : 'border-[var(--color-border)]'}`}>
                    <div className={`w-12 h-12 mx-auto rounded-lg mb-2 ${t === 'dark' ? 'bg-[var(--color-background)]' : t === 'light' ? 'bg-white' : 'bg-gradient-to-r from-white to-[var(--color-background)]'}`} />
                    <p className="font-medium text-[var(--color-text-primary)] capitalize">{t}</p>
                    <p className="text-xs text-[var(--color-text-muted)] mt-1">
                      {t === 'system' ? 'Matches OS' : t === 'light' ? 'Always light' : 'Always dark'}
                    </p>
                  </div>
                </label>
              ))}
            </div>
          </fieldset>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Accent Color</CardTitle>
          <CardDescription>Customize the highlight color</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-3">
            {['#B8F36B', '#3B82F6', '#8B5CF6', '#EC4899', '#F59E0B', '#10B981'].map((color) => (
              <button
                key={color}
                className={`w-10 h-10 rounded-full border-2 transition-transform ${color === '#B8F36B' ? 'ring-2 ring-[var(--color-accent)] scale-110' : ''}`}
                style={{ backgroundColor: color, borderColor: color }}
                aria-label={`Accent color ${color}`}
              />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function PrivacySettings() {
  const [visibility, setVisibility] = useState<'public' | 'private'>('public');
  const [showEmail, setShowEmail] = useState(false);
  const [allowDMs, setAllowDMs] = useState(true);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Account Visibility</CardTitle>
          <CardDescription>Control who can see your profile and posts</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <fieldset>
            <legend className="sr-only">Account visibility</legend>
            <div className="space-y-3">
              {['public', 'private'].map((v) => (
                <label key={v} className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer ${visibility === v ? 'bg-[var(--color-accent-muted)] border border-[var(--color-accent)]' : 'bg-[var(--color-surface)] border border-[var(--color-border)]'}`}>
                  <input
                    type="radio"
                    name="visibility"
                    value={v}
                    checked={visibility === v}
                    onChange={() => setVisibility(v as typeof visibility)}
                    className="sr-only"
                  />
                  <div className="flex-1">
                    <p className="font-medium text-[var(--color-text-primary)] capitalize">{v}</p>
                    <p className="text-sm text-[var(--color-text-muted)]">
                      {v === 'public' ? 'Anyone can see your profile and posts' : 'Only approved followers can see your posts'}
                    </p>
                  </div>
                </label>
              ))}
            </div>
          </fieldset>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Discoverability</CardTitle>
          <CardDescription>Control how others find you</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <label className="flex items-center justify-between">
            <div>
              <p className="font-medium text-[var(--color-text-primary)]">Show email on profile</p>
              <p className="text-sm text-[var(--color-text-muted)]">Allow others to see your email address</p>
            </div>
            <input
              type="checkbox"
              checked={showEmail}
              onChange={(e) => setShowEmail(e.target.checked)}
              className="w-5 h-5 rounded border-[var(--color-border)] text-[var(--color-accent)] focus:ring-[var(--color-accent)]"
            />
          </label>
          <label className="flex items-center justify-between">
            <div>
              <p className="font-medium text-[var(--color-text-primary)]">Allow direct messages</p>
              <p className="text-sm text-[var(--color-text-muted)]">Let anyone send you private messages</p>
            </div>
            <input
              type="checkbox"
              checked={allowDMs}
              onChange={(e) => setAllowDMs(e.target.checked)}
              className="w-5 h-5 rounded border-[var(--color-border)] text-[var(--color-accent)] focus:ring-[var(--color-accent)]"
            />
          </label>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Muted & Blocked Accounts</CardTitle>
          <CardDescription>Manage accounts you've muted or blocked</CardDescription>
        </CardHeader>
        <CardContent>
          <NavLink to="/settings/muted" className="btn btn-secondary">Manage muted accounts</NavLink>
          <NavLink to="/settings/blocked" className="btn btn-secondary ml-2">Manage blocked accounts</NavLink>
        </CardContent>
      </Card>
    </div>
  );
}

function NotificationSettings() {
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(false);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Email Notifications</CardTitle>
          <CardDescription>Receive email updates for activity</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <label className="flex items-center justify-between">
            <div>
              <p className="font-medium text-[var(--color-text-primary)]">All notifications</p>
              <p className="text-sm text-[var(--color-text-muted)]">Get an email for every notification</p>
            </div>
            <input
              type="checkbox"
              checked={emailNotifications}
              onChange={(e) => setEmailNotifications(e.target.checked)}
              className="w-5 h-5 rounded border-[var(--color-border)] text-[var(--color-accent)] focus:ring-[var(--color-accent)]"
            />
          </label>
          <label className="flex items-center justify-between">
            <div>
              <p className="font-medium text-[var(--color-text-primary)]">Weekly digest</p>
              <p className="text-sm text-[var(--color-text-muted)]">Receive a weekly summary of activity</p>
            </div>
            <input
              type="checkbox"
              checked={false}
              onChange={() => {}}
              className="w-5 h-5 rounded border-[var(--color-border)] text-[var(--color-accent)] focus:ring-[var(--color-accent)]"
            />
          </label>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Push Notifications</CardTitle>
          <CardDescription>Browser notifications for real-time updates</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <label className="flex items-center justify-between">
            <div>
              <p className="font-medium text-[var(--color-text-primary)]">Enable push notifications</p>
              <p className="text-sm text-[var(--color-text-muted)]">Receive browser notifications when you're away</p>
            </div>
            <input
              type="checkbox"
              checked={pushNotifications}
              onChange={(e) => setPushNotifications(e.target.checked)}
              className="w-5 h-5 rounded border-[var(--color-border)] text-[var(--color-accent)] focus:ring-[var(--color-accent)]"
            />
          </label>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Notification Types</CardTitle>
          <CardDescription>Choose which activities notify you</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {['Replies to your posts', 'Mentions', 'Reactions', 'New followers', 'Reposts'].map((type) => (
            <label key={type} className="flex items-center justify-between">
              <p className="text-[var(--color-text-primary)]">{type}</p>
              <input
                type="checkbox"
                checked={true}
                onChange={() => {}}
                className="w-5 h-5 rounded border-[var(--color-border)] text-[var(--color-accent)] focus:ring-[var(--color-accent)]"
              />
            </label>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

function SessionSettings() {
  const [sessions] = useState([
    { id: '1', device: 'Chrome on macOS', location: 'San Francisco, CA', current: true, lastActive: 'Now' },
    { id: '2', device: 'Safari on iPhone', location: 'San Francisco, CA', current: false, lastActive: '2 hours ago' },
    { id: '3', device: 'Firefox on Linux', location: 'New York, NY', current: false, lastActive: '3 days ago' },
  ]);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Active Sessions</CardTitle>
          <CardDescription>Manage your logged-in devices</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {sessions.map((session) => (
              <div key={session.id} className="flex items-center justify-between p-3 surface rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[var(--color-border)] flex items-center justify-center">
                    <svg className="w-5 h-5 text-[var(--color-text-muted)]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-medium text-[var(--color-text-primary)]">{session.device}</p>
                    <p className="text-sm text-[var(--color-text-muted)]">{session.location} · {session.lastActive}</p>
                  </div>
                  {session.current && <Badge variant="accent" size="sm">Current</Badge>}
                </div>
                {!session.current && (
                  <Button variant="ghost" size="sm">Revoke</Button>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Security</CardTitle>
          <CardDescription>Additional security options</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <NavLink to="/settings/password" className="btn btn-secondary">Change password</NavLink>
          <NavLink to="/settings/2fa" className="btn btn-secondary ml-2">Two-factor authentication</NavLink>
          <Button variant="danger" className="ml-2">Log out of all sessions</Button>
        </CardContent>
      </Card>
    </div>
  );
}