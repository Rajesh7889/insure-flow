'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import apiClient from '@/lib/api-client';
import { Button } from '@/components';

type TInsuranceProduct = {
  _id: string;
  name: string;
  description?: string;
};

export function NewClaimView() {
  const router = useRouter();
  const [products, setProducts] = useState<TInsuranceProduct[]>([]);
  const [selectedProductId, setSelectedProductId] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [requestedAmount, setRequestedAmount] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await apiClient.get('/insurance-products');

        setProducts(response.data.data.items ?? []);
      } catch {
        setError('Unable to load insurance products');
      }
    }

    loadProducts();
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const response = await apiClient.post('/claims', {
        title,
        description,
        requestedAmount: Number(requestedAmount),
        insuranceProductId: selectedProductId,
      });

      const claimId = response.data.data._id;

      router.push(`/customer?view=claim-details&id=${claimId}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to create claim');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-4">
      <div className="form-control">
        <label className="label">
          <span className="label-text">Insurance Product</span>
        </label>

        <select
          className="select select-bordered w-full"
          value={selectedProductId}
          onChange={(event) => setSelectedProductId(event.target.value)}
          required
        >
          <option value="">Select product</option>

          {products.map((product) => (
            <option key={product._id} value={product._id}>
              {product.name}
            </option>
          ))}
        </select>
      </div>

      <div className="form-control">
        <label className="label">
          <span className="label-text">Claim Title</span>
        </label>

        <input
          className="input input-bordered w-full"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          required
        />
      </div>

      <div className="form-control">
        <label className="label">
          <span className="label-text">Requested Amount</span>
        </label>

        <input
          type="number"
          className="input input-bordered w-full"
          value={requestedAmount}
          onChange={(event) => setRequestedAmount(event.target.value)}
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

      <Button type="submit" label="Create Claim" isLoading={isLoading} />
    </form>
  );
}
