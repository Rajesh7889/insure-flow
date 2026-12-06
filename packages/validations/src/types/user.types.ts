import { Types } from 'mongoose';
import type { TBaseEntity } from './common.types.js';

export type TUserRole =
  'SUPER_ADMIN' | 'ORGANIZATION_ADMIN' | 'CLAIMS_OFFICER' | 'REVIEWER' | 'CUSTOMER';

export type TUserStatus = 'ACTIVE' | 'INACTIVE';

export type TUser = TBaseEntity & {
  organizationId: string | Types.ObjectId;
  name: string;
  email: string;
  passwordHash: string;
  role: TUserRole;
  status: TUserStatus;
};
