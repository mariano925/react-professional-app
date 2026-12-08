import { useCallback, useEffect, useRef, useState } from "react";

const cache = new Map();
const CACHE_TTL_MS = 5 * 60 * 1000;
const DEFAULT_OPTIONS = Object.freeze({});
const CACHE_OPTION_KEYS = [
  "credentials",
  "mode",
  "cache",
  "redirect",
  "referrer",
  "referrerPolicy",
  "integrity",
];

function getNormalizedHeaders(headers) {
  if (!headers) {
    return [];
  }

  try {
    return Array.from(new Headers(headers).entries()).sort(([a], [b]) =>
      a.localeCompare(b),
    );
  } catch {
    // Let fetch report invalid headers through the hook's normal error state.
    return [String(headers)];
  }
}

function getRequestKey(url, options) {
  if (!url) {
    return "";
  }

  const method = (options.method || "GET").toUpperCase();
  const relevantOptions = CACHE_OPTION_KEYS.reduce((result, key) => {
    if (options[key] !== undefined) {
      result[key] = options[key];
    }

    return result;
  }, {});

  return JSON.stringify([
    String(url),
    method,
    getNormalizedHeaders(options.headers),
    relevantOptions,
  ]);
}

function removeExpiredEntries(now) {
  for (const [key, entry] of cache) {
    if (entry.expiresAt <= now) {
      cache.delete(key);
    }
  }
}

export default function useFetch(url, options = DEFAULT_OPTIONS) {
  const requestKey = getRequestKey(url, options);
  const optionsRef = useRef(options);
  const mountedRef = useRef(false);
  const requestSequenceRef = useRef(0);
  const activeRequestRef = useRef(null);
  const [fetchState, setFetchState] = useState({
    key: null,
    data: null,
    isLoading: false,
    error: null,
  });

  useEffect(() => {
    optionsRef.current = options;
  }, [options]);

  const runRequest = useCallback(
    async (force) => {
      const requestId = ++requestSequenceRef.current;
      activeRequestRef.current?.controller.abort();
      activeRequestRef.current = null;

      if (!url) {
        if (mountedRef.current) {
          setFetchState({
            key: requestKey,
            data: null,
            isLoading: false,
            error: null,
          });
        }
        return;
      }

      const currentOptions = optionsRef.current;
      const method = (currentOptions.method || "GET").toUpperCase();
      const canUseCache = method === "GET";
      const now = Date.now();
      removeExpiredEntries(now);

      if (force) {
        cache.delete(requestKey);
      } else if (canUseCache && cache.has(requestKey)) {
        if (mountedRef.current) {
          setFetchState({
            key: requestKey,
            data: cache.get(requestKey).data,
            isLoading: false,
            error: null,
          });
        }
        return;
      }

      const controller = new AbortController();
      const externalSignal = currentOptions.signal;
      const abortFromExternalSignal = () => controller.abort();

      if (externalSignal) {
        if (externalSignal.aborted) {
          controller.abort();
        } else {
          externalSignal.addEventListener("abort", abortFromExternalSignal, {
            once: true,
          });
        }
      }

      activeRequestRef.current = { id: requestId, controller };
      if (mountedRef.current) {
        setFetchState({
          key: requestKey,
          data: null,
          isLoading: true,
          error: null,
        });
      }

      const isCurrentRequest = () =>
        mountedRef.current &&
        requestSequenceRef.current === requestId &&
        activeRequestRef.current?.id === requestId;

      try {
        const response = await fetch(url, {
          ...currentOptions,
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`La solicitud falló (HTTP ${response.status}).`);
        }

        const data = await response.json();

        if (!isCurrentRequest()) {
          return;
        }

        if (canUseCache) {
          cache.set(requestKey, { data, expiresAt: Date.now() + CACHE_TTL_MS });
        }

        setFetchState({ key: requestKey, data, isLoading: false, error: null });
      } catch (requestError) {
        if (!isCurrentRequest()) {
          return;
        }

        if (
          controller.signal.aborted ||
          requestError?.name === "AbortError"
        ) {
          setFetchState({
            key: requestKey,
            data: null,
            isLoading: false,
            error: null,
          });
          return;
        }

        setFetchState({
          key: requestKey,
          data: null,
          isLoading: false,
          error:
            requestError instanceof Error
              ? requestError.message
              : "Ocurrió un error al realizar la petición.",
        });
      } finally {
        externalSignal?.removeEventListener("abort", abortFromExternalSignal);
        if (activeRequestRef.current?.id === requestId) {
          activeRequestRef.current = null;
        }
      }
    },
    [requestKey, url],
  );

  useEffect(() => {
    mountedRef.current = true;
    runRequest(false);

    return () => {
      mountedRef.current = false;
      if (activeRequestRef.current) {
        activeRequestRef.current.controller.abort();
        activeRequestRef.current = null;
        requestSequenceRef.current += 1;
      }
    };
  }, [runRequest]);

  const refetch = useCallback(() => runRequest(true), [runRequest]);
  const currentState =
    fetchState.key === requestKey
      ? fetchState
      : {
          data: null,
          isLoading: Boolean(url),
          error: null,
        };

  return {
    data: currentState.data,
    isLoading: currentState.isLoading,
    error: currentState.error,
    refetch,
  };
}
