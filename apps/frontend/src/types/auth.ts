export type UserRole =
  'SUPER_ADMIN' | 'ORGANIZATION_ADMIN' | 'CLAIMS_OFFICER' | 'REVIEWER' | 'CUSTOMER';

export type AuthUser = {
  id: string;
  organizationId: string;
  name: string;
  email: string;
  role: UserRole;
};

export type LoginResponse = {
  success: boolean;
  message: string;
  data: {
    user: AuthUser;
    accessToken: string;
  };
};
