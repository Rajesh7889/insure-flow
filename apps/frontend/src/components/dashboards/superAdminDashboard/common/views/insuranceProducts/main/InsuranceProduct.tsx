'use client';

import { useEffect, useState } from 'react';
import apiClient from '@/lib/api-client';
import { Button } from '@/components';

type TInsuranceProduct = {
  _id: string;
  name: string;
  type: string;
  description?: string;
  isActive?: boolean;
};

const insuranceTypes = ['VEHICLE', 'PROPERTY', 'TRAVEL', 'HEALTH', 'LIFE'];

export function InsuranceProductsView() {
  const [products, setProducts] = useState<TInsuranceProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [name, setName] = useState('');
  const [type, setType] = useState('VEHICLE');
  const [description, setDescription] = useState('');

  useEffect(() => {
    let ignore = false;

    async function loadProducts() {
      try {
        const response = await apiClient.get('/insurance-products');

        if (!ignore) {
          setProducts(response.data.data.items ?? []);

          setIsLoading(false);
        }
      } catch (err) {
        if (!ignore) {
          setError(err instanceof Error ? err.message : 'Unable to load insurance products');

          setIsLoading(false);
        }
      }
    }

    loadProducts();

    return () => {
      ignore = true;
    };
  }, []);

  async function createProduct(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsCreating(true);
    setError(null);

    try {
      await apiClient.post('/insurance-products', {
        name,
        type,
        description,
        eligibilityRules: [],
        coverageLimits: [],
        requiredDocumentTypes: [],
        isActive: true,
      });

      const response = await apiClient.get('/insurance-products');

      setProducts(response.data.data.items ?? []);

      setShowCreate(false);
      setName('');
      setType('VEHICLE');
      setDescription('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to create insurance product');
    } finally {
      setIsCreating(false);
    }
  }

  if (showCreate) {
    return (
      <form onSubmit={createProduct} className="max-w-2xl space-y-4">
        <div className="form-control">
          <label className="label">
            <span className="label-text text-gray-300">Product Name</span>
          </label>

          <input
            className="input input-bordered w-full bg-gray-800 text-gray-100"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
        </div>

        <div className="form-control">
          <label className="label">
            <span className="label-text text-gray-300">Insurance Type</span>
          </label>

          <select
            className="select select-bordered w-full bg-gray-800 text-gray-100"
            value={type}
            onChange={(event) => setType(event.target.value)}
            required
          >
            {insuranceTypes.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="form-control">
          <label className="label">
            <span className="label-text text-gray-300">Description</span>
          </label>

          <textarea
            className="textarea textarea-bordered w-full bg-gray-800 text-gray-100"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />
        </div>

        {error && (
          <div className="alert alert-error">
            <span>{error}</span>
          </div>
        )}

        <div className="flex gap-2">
          <Button type="submit" label="Create Product" isLoading={isCreating} />

          <Button label="Cancel" variant="ghost" onClick={() => setShowCreate(false)} />
        </div>
      </form>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button label="New Insurance Product" onClick={() => setShowCreate(true)} />
      </div>

      {error && (
        <div className="alert alert-error">
          <span>{error}</span>
        </div>
      )}

      <div className="overflow-x-auto rounded-xl border border-(--secondary)">
        <table className="table">
          <thead>
            <tr className="bg-(--secondary) text-gray-100">
              <th>Name</th>
              <th>Type</th>
              <th>Description</th>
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

            {!isLoading && products.length === 0 && (
              <tr>
                <td colSpan={4} className="text-center text-gray-500">
                  No insurance products found.
                </td>
              </tr>
            )}

            {!isLoading &&
              products.map((product) => (
                <tr key={product._id}>
                  <td>{product.name}</td>

                  <td>
                    <span className="badge badge-outline">{product.type}</span>
                  </td>

                  <td>{product.description ?? '-'}</td>

                  <td>
                    <span className={`badge ${product.isActive ? 'badge-success' : 'badge-ghost'}`}>
                      {product.isActive ? 'ACTIVE' : 'INACTIVE'}
                    </span>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
