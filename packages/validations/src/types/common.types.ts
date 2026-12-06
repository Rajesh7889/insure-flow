export type TBaseEntity = {
  _id?: string;
  createdAt?: Date;
  updatedAt?: Date;
};

export type TPagination = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

export type TApiResponse<T> = {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
};
