/**
 * Main App Component
 * Sets up routing, providers, and application shell.
 */

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { ApplicationShell } from '../components/layout/ApplicationShell';
import { AuthProvider, useAuth } from '../services/auth/AuthProvider';
import { Toaster } from '../components/feedback/Toaster';
import { LoginPage } from '../features/auth/LoginPage';
import { RegisterPage } from '../features/auth/RegisterPage';
import { FeedPage } from '../features/feed/FeedPage';
import { ComposePage } from '../features/posts/ComposePage';
import { PostDetailPage } from '../features/posts/PostDetailPage';
import { ProfilePage } from '../features/profiles/ProfilePage';
import { ExplorePage } from '../features/search/ExplorePage';
import { NotificationsPage } from '../features/notifications/NotificationsPage';
import { BookmarksPage } from '../features/bookmarks/BookmarksPage';
import { SettingsPage } from '../features/settings/SettingsPage';
import { ProtectedRoute, PublicOnlyRoute } from '../components/navigation/ProtectedRoute';
import React from 'react';

// Create QueryClient
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      gcTime: 5 * 60 * 1000,
      retry: (failureCount, error) => {
        if (error instanceof Response && error.status === 401) return false;
        if (error instanceof Error && 'code' in error && (error as any).code === 'unauthorized') return false;
        return failureCount < 3;
      },
      refetchOnWindowFocus: false,
    },
  },
});

// Protected route wrapper
function AuthenticatedApp() {
  const { isAuthenticated, isLoading, checkAuth } = useAuth();

  React.useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[var(--color-background)] flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-2 border-[var(--color-border)] border-t-[var(--color-accent)]" aria-label="Loading" />
      </div>
    );
  }

  return (
    <ApplicationShell />
  );
}

function AppRoutes() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/login" element={<PublicOnlyRoute><LoginPage /></PublicOnlyRoute>} />
      <Route path="/register" element={<PublicOnlyRoute><RegisterPage /></PublicOnlyRoute>} />

      {/* Protected routes */}
      <Route element={<ProtectedRoute><AuthenticatedApp /></ProtectedRoute>}>
        <Route path="/" element={<FeedPage />} />
        <Route path="/compose" element={<ComposePage />} />
        <Route path="/posts/:postId" element={<PostDetailPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/explore" element={<ExplorePage />} />
        <Route path="/notifications" element={<NotificationsPage />} />
        <Route path="/bookmarks" element={<BookmarksPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Route>

      {/* Redirect root to home */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthProvider>
          <AppRoutes />
          <Toaster />
          <ReactQueryDevtools initialIsOpen={false} />
        </AuthProvider>
      </BrowserRouter>
    </QueryClientProvider>
  );
}