/**
 * Application Shell
 * Main layout with responsive navigation, sidebar, and content area.
 */

import React, { type ReactNode } from 'react';
import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { Button } from '../ui/Button';
import { Avatar } from '../ui/Avatar';
import { useAuth } from '../../services/auth/auth-service';

interface NavigationItem {
  path: string;
  label: string;
  icon: ReactNode;
  exact?: boolean;
}

const navigationItems: NavigationItem[] = [
  { path: '/', label: 'Home', icon: <HomeIcon /> },
  { path: '/explore', label: 'Explore', icon: <ExploreIcon /> },
  { path: '/notifications', label: 'Notifications', icon: <NotificationsIcon /> },
  { path: '/bookmarks', label: 'Bookmarks', icon: <BookmarksIcon /> },
  { path: '/profile', label: 'Profile', icon: <ProfileIcon /> },
  { path: '/settings', label: 'Settings', icon: <SettingsIcon /> },
];

// Icon components
function HomeIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
  );
}

function ExploreIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  );
}

function NotificationsIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
    </svg>
  );
}

function BookmarksIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
    </svg>
  );
}

function ProfileIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  );
}

function SettingsIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

function ComposeIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
    </svg>
  );
}

function MenuIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}

function SearchIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  );
}

function LogoIcon({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 32 32" aria-hidden="true">
      <path d="M16 2C8.268 2 2 8.268 2 16s6.268 14 14 14 14-6.268 14-14S23.732 2 16 2zm0 26C10.477 28 6 23.523 6 16S10.477 4 16 4s10 4.477 10 10-4.477 10-10 10z" />
      <path fill="#B8F36B" d="M16 8a8 8 0 100 16 8 8 0 000-16zm0 2a6 6 0 110 12 6 6 0 010-12z" />
    </svg>
  );
}

export function ApplicationShell() {
  const location = useLocation();
  const { user, isAuthenticated, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const handleLogout = async () => {
    await logout();
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[var(--color-background)] flex flex-col">
      {/* Top Bar - Mobile */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-[var(--color-surface)] border-b border-[var(--color-border)]">
        <div className="flex items-center justify-between h-16 px-4">
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="btn-ghost p-2 -ml-2"
            aria-label="Open menu"
            aria-expanded={mobileMenuOpen}
          >
            <MenuIcon />
          </button>

          <NavLink to="/" className="flex items-center gap-2" aria-label="Murmur Home">
            <LogoIcon className="w-7 h-7" />
            <span className="font-semibold text-[var(--color-text-primary)]">Murmur</span>
          </NavLink>

          <div className="w-10" />
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-black/50"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        >
          <aside className="fixed inset-y-0 left-0 w-72 bg-[var(--color-surface)] border-r border-[var(--color-border)] transform transition-transform duration-200" style={{ transform: 'translateX(0)' }}>
            <MobileNavContent onClose={() => setMobileMenuOpen(false)} />
          </aside>
        </div>
      )}

      <div className="flex flex-1 lg:pt-0">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:flex lg:flex-col fixed lg:static inset-y-0 left-0 z-30 w-64 bg-[var(--color-surface)] border-r border-[var(--color-border)] flex-shrink-0">
          <DesktopNavContent />
        </aside>

        {/* Main Content */}
        <main className="flex-1 lg:ml-64 min-w-0">
          <div className="lg:pt-0 pt-16 lg:pt-0">
            <Outlet />
          </div>
        </main>

        {/* Right Sidebar - Desktop */}
        <aside className="hidden xl:flex fixed xl:static inset-y-0 right-0 z-20 w-80 bg-[var(--color-surface)] border-l border-[var(--color-border)] flex-shrink-0">
          <RightSidebarContent />
        </aside>
      </div>
    </div>
  );
}

function DesktopNavContent() {
  const location = useLocation();
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <nav className="flex flex-col h-full p-4" aria-label="Main navigation">
      {/* Logo */}
      <NavLink to="/" className="flex items-center gap-3 px-3 py-2 mb-6" aria-label="Murmur Home">
        <LogoIcon className="w-8 h-8" />
        <span className="font-semibold text-lg text-[var(--color-text-primary)]">Murmur</span>
      </NavLink>

      {/* Navigation Items */}
      <ul className="space-y-1 flex-1" role="list">
        {navigationItems.map((item) => (
          <li key={item.path}>
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[var(--color-accent-muted)] text-[var(--color-accent)]'
                    : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-elevated)] hover:text-[var(--color-text-primary)]'
                }`
              }
              aria-current={location.pathname === item.path ? 'page' : undefined}
            >
              <span className="flex-shrink-0">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>

      {/* Compose Button */}
      <NavLink to="/compose" className="btn btn-primary w-full mb-4 flex items-center justify-center gap-2">
        <ComposeIcon />
        <span>Compose</span>
      </NavLink>

      {/* User Info */}
      {isAuthenticated && user && (
        <div className="border-t border-[var(--color-border)] pt-4">
          <NavLink to="/profile" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-[var(--color-elevated)] transition-colors">
            <Avatar src={undefined} name={user.email} size="md" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-[var(--color-text-primary)] truncate">
                {user.email.split('@')[0]}
              </p>
              <p className="text-xs text-[var(--color-text-muted)] truncate">@{user.email}</p>
            </div>
          </NavLink>
          <Button variant="ghost" className="w-full mt-2 justify-start" onClick={() => logout()}>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            <span>Log out</span>
          </Button>
        </div>
      )}

      {!isAuthenticated && (
        <div className="border-t border-[var(--color-border)] pt-4 space-y-2">
          <NavLink to="/login" className="btn btn-primary w-full flex items-center justify-center">Log in</NavLink>
          <NavLink to="/register" className="btn btn-secondary w-full flex items-center justify-center">Sign up</NavLink>
        </div>
      )}
    </nav>
  );
}

function MobileNavContent({ onClose }: { onClose: () => void }) {
  const location = useLocation();
  const { user, isAuthenticated, logout } = useAuth();

  const handleNavClick = (path: string) => {
    if (path === '/logout') {
      handleLogout();
    }
    onClose();
  };

  const handleLogout = async () => {
    await logout();
  };

  return (
    <div className="flex flex-col h-full p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <NavLink to="/" className="flex items-center gap-3" onClick={onClose} aria-label="Murmur Home">
          <LogoIcon className="w-8 h-8" />
          <span className="font-semibold text-lg text-[var(--color-text-primary)]">Murmur</span>
        </NavLink>
        <button onClick={onClose} className="btn-ghost p-2" aria-label="Close menu">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Navigation Items */}
      <ul className="space-y-1 flex-1" role="list">
        {navigationItems.map((item) => (
          <li key={item.path}>
            <NavLink
              to={item.path}
              onClick={() => onClose()}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                  isActive
                    ? 'bg-[var(--color-accent-muted)] text-[var(--color-accent)]'
                    : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-elevated)] hover:text-[var(--color-text-primary)]'
                }`
              }
              aria-current={location.pathname === item.path ? 'page' : undefined}
            >
              <span className="flex-shrink-0">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>

      {/* Compose Button */}
      <Button variant="primary" className="w-full mb-4" onClick={() => handleNavClick('/compose')}>
        <ComposeIcon />
        <span>Compose</span>
      </Button>

      {/* User Info */}
      {isAuthenticated && user && (
        <div className="border-t border-[var(--color-border)] pt-4 space-y-2">
          <NavLink
            to="/profile"
            onClick={onClose}
            className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-[var(--color-elevated)] transition-colors"
          >
            <Avatar src={undefined} name={user.email} size="md" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-[var(--color-text-primary)] truncate">
                {user.email.split('@')[0]}
              </p>
              <p className="text-xs text-[var(--color-text-muted)] truncate">@{user.email}</p>
            </div>
          </NavLink>
          <Button variant="ghost" className="w-full justify-start" onClick={handleLogout}>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            <span>Log out</span>
          </Button>
        </div>
      )}

      {!isAuthenticated && (
        <div className="border-t border-[var(--color-border)] pt-4 space-y-2">
          <NavLink to="/login" className="btn btn-primary w-full flex items-center justify-center" onClick={() => handleNavClick('/login')}>Log in</NavLink>
          <NavLink to="/register" className="btn btn-secondary w-full flex items-center justify-center" onClick={() => handleNavClick('/register')}>Sign up</NavLink>
        </div>
      )}
    </div>
  );
}

function RightSidebarContent() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="flex flex-col h-full p-4 overflow-y-auto">
      {/* Search */}
      <div className="mb-6">
        <label htmlFor="global-search" className="sr-only">Search</label>
        <div className="relative">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" />
          <input
            id="global-search"
            type="search"
            placeholder="Search Murmur..."
            className="input pl-10"
            aria-label="Search"
          />
        </div>
      </div>

      {/* Suggested Accounts */}
      <section className="mb-6" aria-labelledby="suggested-heading">
        <h2 id="suggested-heading" className="text-sm font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider mb-3">
          Suggested
        </h2>
        <p className="text-sm text-[var(--color-text-muted)]">
          Suggestions appear here when you follow people.
        </p>
      </section>

      {/* Trending Topics */}
      <section className="mb-6" aria-labelledby="trending-heading">
        <h2 id="trending-heading" className="text-sm font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider mb-3">
          Trending
        </h2>
        <p className="text-sm text-[var(--color-text-muted)]">
          Trending topics appear here when available.
        </p>
      </section>

      {/* Product Info */}
      <section aria-labelledby="about-heading">
        <h2 id="about-heading" className="text-sm font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider mb-3">
          About
        </h2>
        <p className="text-sm text-[var(--color-text-muted)] mb-2">
          Murmur — A little less noise.
        </p>
        <p className="text-xs text-[var(--color-text-muted)]">
          A personal social platform for meaningful conversation.
        </p>
      </section>
    </div>
  );
}

export { LogoIcon };