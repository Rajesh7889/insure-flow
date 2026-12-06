import type { TBaseEntity } from './common.types.js';

export type TOrganizationStatus = 'ACTIVE' | 'INACTIVE';

export type TOrganization = TBaseEntity & {
  name: string;
  slug: string;
  status: TOrganizationStatus;
};
