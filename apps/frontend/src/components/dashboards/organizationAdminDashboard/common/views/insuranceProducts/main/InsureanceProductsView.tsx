'use client';

import { useEffect, useState } from 'react';
import apiClient from '@/lib/api-client';
import { Button } from '@/components';

type TInsuranceProduct = {
  _id: string;
  name: string;
  code?: string;
  description?: string;
  status?: string;
};

export function InsuranceProductsView() {
  const [products, setProducts] = useState<TInsuranceProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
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
          setError(err instanceof Error ? err.message : 'Unable to load products');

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
    setIsLoading(true);
    setError(null);

    try {
      await apiClient.post('/insurance-products', {
        name,
        code,
        description,
      });

      const response = await apiClient.get('/insurance-products');

      setProducts(response.data.data.items ?? []);
      setShowCreate(false);
      setName('');
      setCode('');
      setDescription('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to create product');
    } finally {
      setIsLoading(false);
    }
  }

  if (showCreate) {
    return (
      <form onSubmit={createProduct} className="max-w-2xl space-y-4">
        <div className="form-control">
          <label className="label">
            <span className="label-text">Product Name</span>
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
            <span className="label-text">Product Code</span>
          </label>

          <input
            className="input input-bordered w-full"
            value={code}
            onChange={(event) => setCode(event.target.value)}
            required
          />
        </div>

        <div className="form-control">
          <label className="label">
            <span className="label-text">Description</span>
          </label>

          <textarea
            className="textarea textarea-bordered w-full"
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
          <Button type="submit" label="Create Product" isLoading={isLoading} />

          <Button label="Cancel" variant="ghost" onClick={() => setShowCreate(false)} />
        </div>
      </form>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button label="New Product" onClick={() => setShowCreate(true)} />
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
              <th>Code</th>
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

            {!isLoading && products.length === 0 && (
              <tr>
                <td colSpan={3} className="text-center text-(--tertiary)">
                  No insurance products found.
                </td>
              </tr>
            )}

            {!isLoading &&
              products.map((product) => (
                <tr key={product._id}>
                  <td>{product.name}</td>
                  <td>{product.code ?? '-'}</td>

                  <td>
                    <span className="badge badge-outline">{product.status ?? 'ACTIVE'}</span>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
