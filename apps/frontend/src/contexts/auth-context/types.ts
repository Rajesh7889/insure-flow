export enum EAuthAction {
  SET_USER = 'SET_USER',
  SET_LOADING = 'SET_LOADING',
  SET_ERROR = 'SET_ERROR',
  CLEAR_ERROR = 'CLEAR_ERROR',
  LOGOUT = 'LOGOUT',
}

export type TAuthUser = {
  id: string;
  organizationId: string;
  name: string;
  email: string;
  role: 'SUPER_ADMIN' | 'ORGANIZATION_ADMIN' | 'CLAIMS_OFFICER' | 'REVIEWER' | 'CUSTOMER';
};

export type TAuthState = {
  user: TAuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
};

export type TAuthActions =
  | {
      type: EAuthAction.SET_USER;
      payload: {
        user: TAuthUser | null;
      };
    }
  | {
      type: EAuthAction.SET_LOADING;
      payload: {
        isLoading: boolean;
      };
    }
  | {
      type: EAuthAction.SET_ERROR;
      payload: {
        error: string | null;
      };
    }
  | {
      type: EAuthAction.CLEAR_ERROR;
    }
  | {
      type: EAuthAction.LOGOUT;
    };
