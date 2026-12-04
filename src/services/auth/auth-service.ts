/**
 * Authentication Service
 * Handles auth state, token management, and authentication flows.
 */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { api, getAccessToken, setTokens, clearTokens, isTokenExpired, refreshAccessToken } from '../../services/api/api-client';
import { type OwnerPrincipal, type LoginRequest, type RegisterDeviceRequest, type RegisterDeviceResponse, type Session, type Device } from '../../types/api';

// ============================================
// Auth State
// ============================================

// React StrictMode may run the provider effect twice during development. Share
// the bootstrap request so concurrent mounts do not race auth state updates.
let authCheckPromise: Promise<void> | null = null;

export interface AuthState {
  user: OwnerPrincipal | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;

  // Actions
  login: (credentials: LoginRequest) => Promise<void>;
  logout: (allSessions?: boolean) => Promise<void>;
  checkAuth: () => Promise<void>;
  clearError: () => void;
  setUser: (user: OwnerPrincipal | null) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: true,
      error: null,

      clearError: () => set({ error: null }),

      setUser: (user) => set({
        user,
        isAuthenticated: !!user,
        isLoading: false,
      }),

      login: async (credentials) => {
        set({ isLoading: true, error: null });
        try {
          const response = await api.auth.login(credentials);
          setTokens(response.access_token, response.refresh_token, response.access_expires_in);

          // Fetch user profile
          const user = await api.auth.me();
          set({ user, isAuthenticated: true, isLoading: false, error: null });
        } catch (error) {
          const message = error instanceof Error ? error.message : 'Login failed';
          set({ error: message, isLoading: false, user: null, isAuthenticated: false });
          throw error;
        }
      },

      logout: async (allSessions = false) => {
        set({ isLoading: true });
        try {
          if (allSessions) {
            await api.auth.logoutAll();
          } else {
            await api.auth.logout();
          }
        } catch {
          // Ignore logout errors - clear local state anyway
        } finally {
          clearTokens();
          set({ user: null, isAuthenticated: false, isLoading: false, error: null });
        }
      },

      checkAuth: async () => {
        if (authCheckPromise) return authCheckPromise;

        authCheckPromise = (async () => {
          set({ isLoading: true, error: null });
          try {
            const accessToken = getAccessToken();
            if (!accessToken) {
              set({ user: null, isAuthenticated: false, isLoading: false });
              return;
            }

            if (isTokenExpired()) {
              try {
                await refreshAccessToken();
              } catch {
                clearTokens();
                set({ user: null, isAuthenticated: false, isLoading: false });
                return;
              }
            }

            const user = await api.auth.me();
            set({ user, isAuthenticated: true, isLoading: false });
          } catch (error) {
            clearTokens();
            set({ user: null, isAuthenticated: false, isLoading: false, error: error instanceof Error ? error.message : 'Auth check failed' });
          }
        })();

        try {
          await authCheckPromise;
        } finally {
          authCheckPromise = null;
        }
      },
    }),
    {
      name: 'murmur-auth',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

// ============================================
// Device Management
// ============================================

export interface DeviceState {
  devices: Device[];
  currentDevice: RegisterDeviceResponse | null;
  isLoading: boolean;

  registerDevice: (name: string, deviceId?: string) => Promise<RegisterDeviceResponse>;
  loadDevices: () => Promise<void>;
  revokeDevice: (deviceId: string) => Promise<void>;
}

export const useDeviceStore = create<DeviceState>((set, get) => ({
  devices: [],
  currentDevice: null,
  isLoading: false,

  registerDevice: async (name, deviceId) => {
    set({ isLoading: true });
    try {
      const response = await api.devices.register({ device_name: name, device_id: deviceId } as RegisterDeviceRequest);
      set({ currentDevice: response, isLoading: false });
      return response;
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  loadDevices: async () => {
    set({ isLoading: true });
    try {
      const response = await api.devices.list();
      set({ devices: response.devices, isLoading: false });
    } catch {
      set({ isLoading: false });
    }
  },

  revokeDevice: async (deviceId) => {
    await api.devices.revoke(deviceId);
    const { devices } = get();
    set({ devices: devices.filter((d) => d.id !== deviceId) });
  },
}));

// ============================================
// Session Management
// ============================================

export interface SessionState {
  sessions: Session[];
  isLoading: boolean;

  loadSessions: () => Promise<void>;
  revokeSession: (sessionId: string) => Promise<void>;
}

export const useSessionStore = create<SessionState>((set, get) => ({
  sessions: [],
  isLoading: false,

  loadSessions: async () => {
    set({ isLoading: true });
    try {
      const response = await api.auth.sessions();
      set({ sessions: response.sessions, isLoading: false });
    } catch {
      set({ isLoading: false });
    }
  },

  revokeSession: async (sessionId) => {
    await api.auth.revokeSession(sessionId);
    const { sessions } = get();
    set({ sessions: sessions.filter((s) => s.id !== sessionId) });
  },
}));

// ============================================
// Auth Helpers
// ============================================

export function useAuth() {
  const { user, isAuthenticated, isLoading, error, login, logout, checkAuth, clearError } = useAuthStore();
  return { user, isAuthenticated, isLoading, error, login, logout, checkAuth, clearError };
}

export function useDevice() {
  const { devices, currentDevice, isLoading, registerDevice, loadDevices, revokeDevice } = useDeviceStore();
  return { devices, currentDevice, isLoading, registerDevice, loadDevices, revokeDevice };
}

export function useSessions() {
  const { sessions, isLoading, loadSessions, revokeSession } = useSessionStore();
  return { sessions, isLoading, loadSessions, revokeSession };
}
