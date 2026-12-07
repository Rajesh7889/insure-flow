export type TPaginatedResponse<T> = {
  success: boolean;
  message?: string;
  data: {
    items: T[];
    total: number;
    page: number;
    limit: number;
    totalPages?: number;
  };
};

export type TApiResponse<T> = {
  success: boolean;
  message?: string;
  data: T;
};
