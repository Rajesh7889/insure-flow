'use client';

import { useState } from 'react';
import styles from './page.module.css';
import { Button } from '@/components';

type ApiResponse = {
  message?: string;
};

export default function Index() {
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function handleClick() {
    setIsLoading(true);
    setError(null);
    setMessage(null);

    try {
      const response = await fetch('/api/health', {
        method: 'GET',
        cache: 'no-store',
      });

      if (!response.ok) {
        throw new Error(`API request failed with status ${response.status}`);
      }

      const data: ApiResponse = await response.json();
      setMessage(data.message ?? 'No message received');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className={styles.page}>
      <Button onClick={handleClick} isLoading={isLoading} />

      {message && <p>API response: {message}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
}
