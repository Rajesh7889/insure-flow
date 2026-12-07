'use client';

import { useEffect, useState } from 'react';
import apiClient from '@/lib/api-client';
import { Button } from '@/components';

type TOrganization = {
  _id: string;
  name: string;
  slug?: string;
  status?: string;
};

export function OrganizationsView() {
  const [organizations, setOrganizations] = useState<TOrganization[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');

  useEffect(() => {
    let ignore = false;

    async function loadOrganizations() {
      try {
        const response = await apiClient.get('/organizations');

        if (!ignore) {
          setOrganizations(response.data.data.items ?? []);

          setIsLoading(false);
        }
      } catch (err) {
        if (!ignore) {
          setError(err instanceof Error ? err.message : 'Unable to load organizations');

          setIsLoading(false);
        }
      }
    }

    loadOrganizations();

    return () => {
      ignore = true;
    };
  }, []);

  async function createOrganization(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      await apiClient.post('/organizations', {
        name,
        slug,
      });

      const response = await apiClient.get('/organizations');

      setOrganizations(response.data.data.items ?? []);

      setShowCreate(false);
      setName('');
      setSlug('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to create organization');
    } finally {
      setIsLoading(false);
    }
  }

  if (showCreate) {
    return (
      <form onSubmit={createOrganization} className="max-w-2xl space-y-4">
        <div className="form-control">
          <label className="label">
            <span className="label-text">Organization Name</span>
          </label>

          <input
            className="input input-bordered w-full"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
        </div>

        <div className="form-control">
          <label className="label">
            <span className="label-text">Slug</span>
          </label>

          <input
            className="input input-bordered w-full"
            value={slug}
            onChange={(event) => setSlug(event.target.value)}
            required
          />
        </div>

        {error && (
          <div className="alert alert-error">
            <span>{error}</span>
          </div>
        )}

        <div className="flex gap-2">
          <Button type="submit" label="Create Organization" isLoading={isLoading} />

          <Button label="Cancel" variant="ghost" onClick={() => setShowCreate(false)} />
        </div>
      </form>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button label="New Organization" onClick={() => setShowCreate(true)} />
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
              <th>Name</th>
              <th>Slug</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {isLoading && (
              <tr>
                <td colSpan={3} className="text-center">
                  <span className="loading loading-spinner" />
                </td>
              </tr>
            )}

            {!isLoading && organizations.length === 0 && (
              <tr>
                <td colSpan={3} className="text-center text-(--tertiary)">
                  No organizations found.
                </td>
              </tr>
            )}

            {!isLoading &&
              organizations.map((organization) => (
                <tr key={organization._id}>
                  <td>{organization.name}</td>
                  <td>{organization.slug ?? '-'}</td>

                  <td>
                    <span className="badge badge-outline">{organization.status ?? 'ACTIVE'}</span>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
