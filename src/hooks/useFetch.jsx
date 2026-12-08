import { useEffect, useState } from "react";

const cache = new Map();

export default function useFetch(url) {
  const [fetchState, setFetchState] = useState({
    url: null,
    data: null,
    status: "idle",
    error: null,
  });

  useEffect(() => {
    let isActive = true;
    const controller = new AbortController();

    const loadData = async () => {
      if (!url) {
        setFetchState({ url, data: null, status: "idle", error: null });
        return;
      }

      if (cache.has(url)) {
        setFetchState({
          url,
          data: cache.get(url),
          status: "success",
          error: null,
        });
        return;
      }

      setFetchState({ url, data: null, status: "loading", error: null });

      try {
        const response = await fetch(url, { signal: controller.signal });

        if (!response.ok) {
          throw new Error(`La solicitud falló (HTTP ${response.status}).`);
        }

        const data = await response.json();
        if (!isActive) {
          return;
        }

        cache.set(url, data);
        setFetchState({ url, data, status: "success", error: null });
      } catch (requestError) {
        if (!isActive || requestError.name === "AbortError") {
          return;
        }

        setFetchState({
          url,
          data: null,
          status: "error",
          error:
            requestError instanceof Error
              ? requestError.message
              : "Ocurrió un error al realizar la petición.",
        });
      }
    };

    loadData();

    return () => {
      isActive = false;
      controller.abort();
    };
  }, [url]);

  if (fetchState.url !== url) {
    return {
      data: null,
      status: url ? "loading" : "idle",
      error: null,
    };
  }

  return {
    data: fetchState.data,
    status: fetchState.status,
    error: fetchState.error,
  };
}