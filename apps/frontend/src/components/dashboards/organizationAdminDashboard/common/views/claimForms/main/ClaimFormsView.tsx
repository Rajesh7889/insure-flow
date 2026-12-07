'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import apiClient from '@/lib/api-client';
import { Button } from '@/components';

type TClaimForm = {
  _id: string;
  name: string;
  status?: string;
  version?: number;
};

export function ClaimFormsView() {
  const router = useRouter();
  const [forms, setForms] = useState<TClaimForm[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    async function loadForms() {
      try {
        const response = await apiClient.get('/claim-forms');

        if (!ignore) {
          setForms(response.data.data.items ?? []);
          setIsLoading(false);
        }
      } catch (err) {
        if (!ignore) {
          setError(err instanceof Error ? err.message : 'Unable to load claim forms');

          setIsLoading(false);
        }
      }
    }

    loadForms();

    return () => {
      ignore = true;
    };
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button
          label="New Form"
          onClick={() => router.push('/organization-admin?view=form-builder&operation=create')}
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
              <th>Form</th>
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

            {!isLoading && forms.length === 0 && (
              <tr>
                <td colSpan={4} className="text-center text-(--tertiary)">
                  No claim forms found.
                </td>
              </tr>
            )}

            {!isLoading &&
              forms.map((form) => (
                <tr key={form._id}>
                  <td>{form.name}</td>
                  <td>{form.version ?? 1}</td>

                  <td>
                    <span className="badge badge-outline">{form.status ?? 'DRAFT'}</span>
                  </td>

                  <td>
                    <button
                      type="button"
                      className="btn btn-xs btn-outline"
                      onClick={() =>
                        router.push(
                          `/organization-admin?view=form-builder&operation=details&id=${form._id}`,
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
