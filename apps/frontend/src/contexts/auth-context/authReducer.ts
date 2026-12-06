import { EAuthAction, TAuthActions, type TAuthState } from './types';

export const initialAuthState: TAuthState = {
  user: null,
  isAuthenticated: false,
  isLoading: true,
  error: null,
};

export function authReducer(state: TAuthState, action: TAuthActions): TAuthState {
  switch (action.type) {
    case EAuthAction.SET_USER:
      return {
        ...state,
        user: action.payload.user,
        isAuthenticated: Boolean(action.payload.user),
        isLoading: false,
      };

    case EAuthAction.SET_LOADING:
      return {
        ...state,
        isLoading: action.payload.isLoading,
      };

    case EAuthAction.SET_ERROR:
      return {
        ...state,
        error: action.payload.error,
        isLoading: false,
      };

    case EAuthAction.CLEAR_ERROR:
      return {
        ...state,
        error: null,
      };

    case EAuthAction.LOGOUT:
      return {
        ...initialAuthState,
        isLoading: false,
      };

    default:
      return state;
  }
}
