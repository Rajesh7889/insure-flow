'use client';

import { useEffect, useState } from 'react';
import apiClient from '@/lib/api-client';

type TUser = {
  _id: string;
  name: string;
  email: string;
  role: string;
  organizationId?: string;
  status?: string;
};

export function UsersView() {
  const [users, setUsers] = useState<TUser[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    async function loadUsers() {
      try {
        const response = await apiClient.get('/users');

        if (!ignore) {
          setUsers(response.data.data.items ?? []);
          setIsLoading(false);
        }
      } catch (err) {
        if (!ignore) {
          setError(err instanceof Error ? err.message : 'Unable to load users');

          setIsLoading(false);
        }
      }
    }

    loadUsers();

    return () => {
      ignore = true;
    };
  }, []);

  return (
    <div className="space-y-4">
      {error && (
        <div className="alert alert-error">
          <span>{error}</span>
        </div>
      )}

      <div className="overflow-x-auto rounded-xl border border-(--secondary)">
        <table className="table">
          <thead>
            <tr className="bg-(--secondary) text-(--primary)">
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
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

            {!isLoading && users.length === 0 && (
              <tr>
                <td colSpan={4} className="text-center text-(--tertiary)">
                  No users found.
                </td>
              </tr>
            )}

            {!isLoading &&
              users.map((user) => (
                <tr key={user._id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.role.replace(/_/g, ' ')}</td>

                  <td>
                    <span className="badge badge-outline">{user.status ?? 'ACTIVE'}</span>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
