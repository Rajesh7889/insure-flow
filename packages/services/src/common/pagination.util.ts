export type TSortDirection = 'asc' | 'desc';

export type TPaginationInput = {
  page: number;
  limit: number;
  sortBy: string;
  sortDirection: TSortDirection;
};

export type TPaginationOptions = {
  skip: number;
  limit: number;
  sort: Record<string, 1 | -1>;
};

export function buildPagination(filters: TPaginationInput): TPaginationOptions {
  const page = Math.max(1, filters.page);
  const limit = Math.max(1, filters.limit);

  return {
    skip: (page - 1) * limit,
    limit,
    sort: { [filters.sortBy]: filters.sortDirection === 'asc' ? 1 : -1 },
  };
}

export function buildPaginationResponse(page: number, limit: number, total: number) {
  return { page, limit, total, totalPages: Math.ceil(total / limit) };
}
