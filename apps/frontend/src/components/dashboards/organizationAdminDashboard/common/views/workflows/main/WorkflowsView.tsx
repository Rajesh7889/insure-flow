'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import apiClient from '@/lib/api-client';
import { Button } from '@/components';

type TWorkflow = {
  _id: string;
  name: string;
  status?: string;
  version?: number;
};

export function WorkflowsView() {
  const router = useRouter();
  const [workflows, setWorkflows] = useState<TWorkflow[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    async function loadWorkflows() {
      try {
        const response = await apiClient.get('/workflows');

        if (!ignore) {
          setWorkflows(response.data.data.items ?? []);

          setIsLoading(false);
        }
      } catch (err) {
        if (!ignore) {
          setError(err instanceof Error ? err.message : 'Unable to load workflows');

          setIsLoading(false);
        }
      }
    }

    loadWorkflows();

    return () => {
      ignore = true;
    };
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button
          label="New Workflow"
          onClick={() => router.push('/organization-admin?view=workflow-builder&operation=create')}
        />
      </div>

      {error && (
        <div className="alert alert-error">
          <span>{error}</span>
        </div>
      )}

      <div className="overflow-x-auto rounded-xl border border-(--secondary)">
        <table className="table">
          <thead>
            <tr className="bg-(--secondary) text-(--primary)">
              <th>Workflow</th>
              <th>Version</th>
              <th>Status</th>
              <th />
            </tr>
          </thead>

          <tbody>
            {isLoading && (
              <tr>
                <td colSpan={4} className="text-center">
                  <span className="loading loading-spinner" />
                </td>
              </tr>
            )}

            {!isLoading && workflows.length === 0 && (
              <tr>
                <td colSpan={4} className="text-center text-(--tertiary)">
                  No workflows found.
                </td>
              </tr>
            )}

            {!isLoading &&
              workflows.map((workflow) => (
                <tr key={workflow._id}>
                  <td>{workflow.name}</td>
                  <td>{workflow.version ?? 1}</td>

                  <td>
                    <span className="badge badge-outline">{workflow.status ?? 'DRAFT'}</span>
                  </td>

                  <td>
                    <button
                      type="button"
                      className="btn btn-xs btn-outline"
                      onClick={() =>
                        router.push(
                          `/organization-admin?view=workflow-builder&operation=details&id=${workflow._id}`,
                        )
                      }
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
