'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from 'react';
import { authReducer, initialAuthState } from './authReducer';
import { EAuthAction, type TAuthState } from './types';
import {
  clearAuthStorage,
  getStoredAccessToken,
  getStoredUser,
  login as loginRequest,
  TLoginPayload,
} from '@/services';

type TAuthContextValue = {
  state: TAuthState;
  login: (payload: TLoginPayload) => Promise<void>;
  logout: () => void;
  clearError: () => void;
};

const AuthContext = createContext<TAuthContextValue | undefined>(undefined);

const TOKEN_KEY = 'insureflow_access_token';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, initialAuthState);

  useEffect(() => {
    const token = getStoredAccessToken();
    const user = getStoredUser();

    if (token && user) {
      dispatch({ type: EAuthAction.SET_USER, payload: { user } });
      return;
    }

    dispatch({ type: EAuthAction.SET_LOADING, payload: { isLoading: false } });
  }, []);

  const login = useCallback(async (payload: TLoginPayload) => {
    dispatch({ type: EAuthAction.SET_LOADING, payload: { isLoading: true } });
    dispatch({ type: EAuthAction.CLEAR_ERROR });

    try {
      const { user } = await loginRequest(payload);
      dispatch({ type: EAuthAction.SET_USER, payload: { user } });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to sign in';
      dispatch({ type: EAuthAction.SET_ERROR, payload: { error: message } });

      throw error;
    }
  }, []);

  const logout = useCallback(() => {
    clearAuthStorage();
    dispatch({ type: EAuthAction.LOGOUT });
    window.location.href = '/login';
  }, []);

  const clearError = useCallback(() => {
    dispatch({ type: EAuthAction.CLEAR_ERROR });
  }, []);

  const value = useMemo(
    () => ({ state, login, logout, clearError }),
    [state, login, logout, clearError],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuthContext() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuthContext must be used within an AuthProvider');
  return context;
}
