'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import apiClient from '@/lib/api-client';
import { Button } from '@/components';

type TInsuranceProduct = {
  _id: string;
  name: string;
};

type TClaimForm = {
  _id: string;
  name: string;
};

export function NewClaimView() {
  const router = useRouter();

  const [products, setProducts] = useState<TInsuranceProduct[]>([]);
  const [forms, setForms] = useState<TClaimForm[]>([]);

  const [productId, setProductId] = useState('');
  const [formVersionId, setFormVersionId] = useState('');

  const [incidentDate, setIncidentDate] = useState('');
  const [estimatedAmount, setEstimatedAmount] = useState('');
  const [description, setDescription] = useState('');

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    async function loadProducts() {
      try {
        const response = await apiClient.get('/insurance-products');

        if (!ignore) {
          setProducts(response.data.data.items ?? []);
        }
      } catch {
        if (!ignore) {
          setError('Unable to load insurance products');
        }
      }
    }

    loadProducts();

    return () => {
      ignore = true;
    };
  }, []);

  useEffect(() => {
    let ignore = false;

    async function loadForms() {
      if (!productId) {
        setForms([]);
        setFormVersionId('');
        return;
      }

      try {
        const response = await apiClient.get('/forms', {
          params: {
            productId,
            status: 'PUBLISHED',
          },
        });

        if (!ignore) {
          setForms(response.data.data.items ?? []);
        }
      } catch {
        if (!ignore) {
          setError('Unable to load claim forms');
        }
      }
    }

    loadForms();

    return () => {
      ignore = true;
    };
  }, [productId]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const response = await apiClient.post('/claims', {
        productId,
        formVersionId,
        formData: {
          incidentDate,
          estimatedAmount: Number(estimatedAmount),
          description,
        },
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
          <span className="label-text text-gray-300">Insurance Product</span>
        </label>

        <select
          className="select select-bordered w-full bg-gray-800 text-gray-100"
          value={productId}
          onChange={(event) => setProductId(event.target.value)}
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
          <span className="label-text text-gray-300">Claim Form</span>
        </label>

        <select
          className="select select-bordered w-full bg-gray-800 text-gray-100"
          value={formVersionId}
          onChange={(event) => setFormVersionId(event.target.value)}
          required
          disabled={!productId}
        >
          <option value="">Select form</option>

          {forms.map((form) => (
            <option key={form._id} value={form._id}>
              {form.name}
            </option>
          ))}
        </select>
      </div>

      <div className="form-control">
        <label className="label">
          <span className="label-text text-gray-300">Incident Date</span>
        </label>

        <input
          type="date"
          className="input input-bordered w-full bg-gray-800 text-gray-100"
          value={incidentDate}
          onChange={(event) => setIncidentDate(event.target.value)}
          required
        />
      </div>

      <div className="form-control">
        <label className="label">
          <span className="label-text text-gray-300">Estimated Claim Amount</span>
        </label>

        <input
          type="number"
          className="input input-bordered w-full bg-gray-800 text-gray-100"
          value={estimatedAmount}
          onChange={(event) => setEstimatedAmount(event.target.value)}
          required
        />
      </div>

      <div className="form-control">
        <label className="label">
          <span className="label-text text-gray-300">Incident Description</span>
        </label>

        <textarea
          className="textarea textarea-bordered w-full bg-gray-800 text-gray-100"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          required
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
