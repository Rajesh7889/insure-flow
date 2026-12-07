'use client';

import { useCallback, useEffect, useState } from 'react';
import { Button } from '@/components';
import apiClient from '@/lib/api-client';

export type TResourceColumn<T> = {
  key: string;
  header: string;
  render: (item: T) => React.ReactNode;
};

type TResourceListProps<T> = {
  title: string;
  description?: string;
  endpoint: string;
  columns: TResourceColumn<T>[];
  createLabel?: string;
  onCreate?: () => void;
  refreshKey?: number;
};

export function ResourceList<T extends { _id: string }>({
  title,
  description,
  endpoint,
  columns,
  createLabel,
  onCreate,
  refreshKey = 0,
}: TResourceListProps<T>) {
  const [items, setItems] = useState<T[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadItems = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await apiClient.get(endpoint, {
        params: {
          page: 1,
          limit: 50,
        },
      });

      setItems(response.data?.data?.items ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load data');
    } finally {
      setIsLoading(false);
    }
  }, [endpoint]);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      void loadItems();
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [loadItems, refreshKey]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">{title}</h1>

          {description && <p className="text-base-content/70">{description}</p>}
        </div>

        {createLabel && onCreate && <Button label={createLabel} onClick={onCreate} />}
      </div>

      {error && (
        <div className="alert alert-error">
          <span>{error}</span>
        </div>
      )}

      <div className="overflow-x-auto rounded-box border border-base-300 bg-base-100">
        <table className="table">
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column.key}>{column.header}</th>
              ))}
            </tr>
          </thead>

          <tbody>
            {isLoading && (
              <tr>
                <td colSpan={columns.length} className="text-center">
                  <span className="loading loading-spinner" />
                </td>
              </tr>
            )}

            {!isLoading && items.length === 0 && (
              <tr>
                <td colSpan={columns.length} className="text-center text-base-content/60">
                  No records found.
                </td>
              </tr>
            )}

            {!isLoading &&
              items.map((item) => (
                <tr key={item._id}>
                  {columns.map((column) => (
                    <td key={column.key}>{column.render(item)}</td>
                  ))}
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
