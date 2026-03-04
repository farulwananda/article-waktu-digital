'use client';

import { useState, useCallback } from 'react';
import { copyToClipboard } from '@/lib/utils';

/**
 * Custom hook untuk copy to clipboard dengan proper error handling
 */
export interface UseClipboardOptions {
  successMessage?: string;
  errorMessage?: string;
  resetDelay?: number;
}

export function useClipboard({
  successMessage = 'Berhasil disalin',
  errorMessage = 'Gagal menyalin',
  resetDelay = 2000,
}: UseClipboardOptions = {}) {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const copy = useCallback(
    async (text: string): Promise<boolean> => {
      try {
        const success = await copyToClipboard(text);
        if (success) {
          setCopied(true);
          setError(null);
          setTimeout(() => setCopied(false), resetDelay);
          return true;
        } else {
          setError(errorMessage);
          return false;
        }
      } catch (err) {
        const message = err instanceof Error ? err.message : errorMessage;
        setError(message);
        return false;
      }
    },
    [errorMessage, resetDelay]
  );

  const reset = useCallback(() => {
    setCopied(false);
    setError(null);
  }, []);

  return {
    copied,
    error,
    copy,
    reset,
  };
}
