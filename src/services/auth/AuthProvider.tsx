/**
 * Authentication Provider and Context
 * Wraps the app with auth state management.
 */

import { createContext, useContext, useEffect, type ReactNode } from 'react';
import { useAuthStore, useDeviceStore, useSessionStore } from './auth-service';

// Auth context for provider pattern
interface AuthContextValue {
  isAuthenticated: boolean;
  isLoading: boolean;
  checkAuth: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const { isAuthenticated, isLoading, checkAuth } = useAuthStore();
  const { loadDevices } = useDeviceStore();
  const { loadSessions } = useSessionStore();

  useEffect(() => {
    checkAuth();
    if (isAuthenticated) {
      loadDevices();
      loadSessions();
    }
  }, [checkAuth, isAuthenticated, loadDevices, loadSessions]);

  return (
    <AuthContext.Provider value={{ isAuthenticated, isLoading, checkAuth }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuthContext() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuthContext must be used within AuthProvider');
  }
  return context;
}

// Re-export store hooks
export { useAuthStore, useDeviceStore, useSessionStore };
export { useAuth, useDevice, useSessions } from './auth-service';
export type { AuthState } from './auth-service';