import apiClient from '@/lib/api-client';

export type TLoginPayload = {
  email: string;
  password: string;
};

export type TLoginResponse = {
  success: boolean;
  message: string;
  data: {
    user: {
      id: string;
      organizationId: string;
      name: string;
      email: string;
      role: 'SUPER_ADMIN' | 'ORGANIZATION_ADMIN' | 'CLAIMS_OFFICER' | 'REVIEWER' | 'CUSTOMER';
    };
    accessToken: string;
  };
};

const TOKEN_KEY = 'insureflow_access_token';
const USER_KEY = 'insureflow_user';

export function getStoredAccessToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function getStoredUser() {
  if (typeof window === 'undefined') return null;

  const storedUser = localStorage.getItem(USER_KEY);

  if (!storedUser) {
    return null;
  }

  try {
    return JSON.parse(storedUser);
  } catch {
    clearAuthStorage();
    return null;
  }
}

export function clearAuthStorage() {
  if (typeof window === 'undefined') {
    return;
  }

  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

export async function login(payload: TLoginPayload): Promise<TLoginResponse['data']> {
  const response = await apiClient.post<TLoginResponse>('/auth/login', payload);

  const { user, accessToken } = response.data.data;

  localStorage.setItem(TOKEN_KEY, accessToken);
  localStorage.setItem(USER_KEY, JSON.stringify(user));

  return response.data.data;
}
