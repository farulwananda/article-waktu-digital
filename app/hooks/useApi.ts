'use client';

import { useState, useCallback, useRef, useEffect } from 'react';

/**
 * Custom hook untuk menangani API calls dengan error handling, loading states, dan retry logic
 * Production-grade hook dengan proper type safety dan cleanup
 */

interface ApiState<T> {
  data: T | null;
  error: Error | null;
  isLoading: boolean;
  isSuccess: boolean;
}

interface ApiOptions {
  retry?: number;
  retryDelay?: number;
  timeout?: number;
  onSuccess?: (data: unknown) => void;
  onError?: (error: Error) => void;
}

export function useApi<T>({
  retry = 0,
  retryDelay = 1000,
  timeout = 30000,
  onSuccess,
  onError,
}: ApiOptions = {}) {
  const [state, setState] = useState<ApiState<T>>({
    data: null,
    error: null,
    isLoading: false,
    isSuccess: false,
  });

  const abortControllerRef = useRef<AbortController | null>(null);
  const timeoutIdRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const retryCountRef = useRef(0);

  // Cleanup function untuk abort requests dan clear timeouts
  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      if (timeoutIdRef.current) {
        clearTimeout(timeoutIdRef.current);
      }
    };
  }, []);

  const execute = useCallback(
    async (
      url: string,
      options?: RequestInit & { body?: Record<string, unknown> | string }
    ): Promise<T | null> => {
      // Reset state sebelum request baru
      setState((prev) => ({ ...prev, isLoading: true, error: null, isSuccess: false }));

      // Abort request sebelumnya jika ada
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }

      abortControllerRef.current = new AbortController();

      try {
        // Setup timeout
        timeoutIdRef.current = setTimeout(() => {
          abortControllerRef.current?.abort();
        }, timeout);

        // Handle body yang sudah di-stringify atau belum
        const bodyValue = options?.body;
        const bodyString = typeof bodyValue === 'string' ? bodyValue : (bodyValue ? JSON.stringify(bodyValue) : undefined);

        const response = await fetch(url, {
          ...options,
          signal: abortControllerRef.current.signal,
          headers: {
            'Content-Type': 'application/json',
            ...options?.headers,
          },
          body: bodyString,
        });

        clearTimeout(timeoutIdRef.current);

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(
            errorData.message || `HTTP error! status: ${response.status}`
          );
        }

        const data = await response.json();

        setState({
          data: data as T,
          error: null,
          isLoading: false,
          isSuccess: true,
        });

        onSuccess?.(data);
        retryCountRef.current = 0; // Reset retry count pada success

        return data as T;
      } catch (error) {
        // Skip retry logic jika request di-abort
        if (error instanceof Error && error.name === 'AbortError') {
          setState((prev) => ({ ...prev, isLoading: false }));
          return null;
        }

        const apiError = error instanceof Error ? error : new Error('An unexpected error occurred');

        // Retry logic dengan exponential backoff
        if (retryCountRef.current < retry) {
          retryCountRef.current += 1;
          await new Promise((resolve) =>
            setTimeout(resolve, retryDelay * Math.pow(2, retryCountRef.current - 1))
          );
          return execute(url, options);
        }

        setState({
          data: null,
          error: apiError,
          isLoading: false,
          isSuccess: false,
        });

        onError?.(apiError);
        retryCountRef.current = 0;

        return null;
      }
    },
    [retry, retryDelay, timeout, onSuccess, onError]
  );

  const reset = useCallback(() => {
    setState({
      data: null,
      error: null,
      isLoading: false,
      isSuccess: false,
    });
    retryCountRef.current = 0;
  }, []);

  const cancel = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    if (timeoutIdRef.current) {
      clearTimeout(timeoutIdRef.current);
    }
    setState((prev) => ({ ...prev, isLoading: false }));
  }, []);

  return {
    ...state,
    execute,
    reset,
    cancel,
  };
}

/**
 * Hook khusus untuk POST requests
 */
export function usePostApi<T>(options?: ApiOptions) {
  const api = useApi<T>(options);

  const post = useCallback(
    async (url: string, body: Record<string, unknown> | string) => {
      return api.execute(url, {
        method: 'POST',
        body: JSON.stringify(body),
      });
    },
    [api]
  );

  return {
    ...api,
    post,
  };
}

/**
 * Hook khusus untuk GET requests
 */
export function useGetApi<T>(options?: ApiOptions) {
  const api = useApi<T>(options);

  const get = useCallback(
    async (url: string) => {
      return api.execute(url, {
        method: 'GET',
      });
    },
    [api]
  );

  return {
    ...api,
    get,
  };
}
