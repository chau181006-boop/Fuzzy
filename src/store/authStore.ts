import { useSyncExternalStore } from 'react';

import { authApi, type AuthUser } from '../services/api';

type AuthState = {
  token: string | null;
  user: AuthUser | null;
  loading: boolean;
  error: string | null;
};

const tokenKey = 'fuzzy.auth.token';
const userKey = 'fuzzy.auth.user';

const readStoredUser = () => {
  try {
    const rawUser = localStorage.getItem(userKey);
    return rawUser ? JSON.parse(rawUser) as AuthUser : null;
  } catch {
    return null;
  }
};

let state: AuthState = {
  token: localStorage.getItem(tokenKey),
  user: readStoredUser(),
  loading: false,
  error: null,
};

const listeners = new Set<() => void>();

const emit = () => listeners.forEach((listener) => listener());

const setState = (nextState: Partial<AuthState>) => {
  state = { ...state, ...nextState };
  emit();
};

const persistAuth = (token: string, user: AuthUser) => {
  localStorage.setItem(tokenKey, token);
  localStorage.setItem(userKey, JSON.stringify(user));
  setState({ token, user, loading: false, error: null });
};

const clearAuth = () => {
  localStorage.removeItem(tokenKey);
  localStorage.removeItem(userKey);
  setState({ token: null, user: null, loading: false });
};

export const authStore = {
  getState: () => state,
  subscribe: (listener: () => void) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  register: async (payload: { name: string; email: string; password: string; phone?: string }) => {
    setState({ loading: true, error: null });
    try {
      const result = await authApi.register(payload);
      persistAuth(result.token, result.user);
      return result.user;
    } catch (error) {
      setState({ loading: false, error: error instanceof Error ? error.message : 'Register failed' });
      throw error;
    }
  },
  login: async (payload: { email: string; password: string }) => {
    setState({ loading: true, error: null });
    try {
      const result = await authApi.login(payload);
      persistAuth(result.token, result.user);
      return result.user;
    } catch (error) {
      setState({ loading: false, error: error instanceof Error ? error.message : 'Login failed' });
      throw error;
    }
  },
  loadProfile: async () => {
    if (!state.token) return null;
    setState({ loading: true, error: null });
    try {
      const result = await authApi.profile(state.token);
      localStorage.setItem(userKey, JSON.stringify(result.user));
      setState({ user: result.user, loading: false, error: null });
      return result.user;
    } catch (error) {
      clearAuth();
      setState({ error: error instanceof Error ? error.message : 'Session expired' });
      return null;
    }
  },
  updateProfile: async (payload: { name: string; phone: string }) => {
    if (!state.token) throw new Error('Unauthorized');
    setState({ loading: true, error: null });
    try {
      const result = await authApi.updateProfile(state.token, payload);
      localStorage.setItem(userKey, JSON.stringify(result.user));
      setState({ user: result.user, loading: false, error: null });
      return result.user;
    } catch (error) {
      setState({ loading: false, error: error instanceof Error ? error.message : 'Update failed' });
      throw error;
    }
  },
  logout: async () => {
    const currentToken = state.token;
    clearAuth();
    if (currentToken) {
      await authApi.logout(currentToken).catch(() => undefined);
    }
  },
};

export const useAuthStore = <T>(selector: (currentState: AuthState) => T) => (
  useSyncExternalStore(authStore.subscribe, () => selector(authStore.getState()))
);
