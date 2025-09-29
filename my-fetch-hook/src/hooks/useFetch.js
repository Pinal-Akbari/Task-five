import { useCallback, useEffect, useRef, useState } from "react";

/**
 * useFetch(url, options?)
 * Returns: { data, loading, error, refetch, abort }
 */
export default function useFetch(url, options = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(Boolean(url));
  const [error, setError] = useState(null);
  const controllerRef = useRef(null);
  const optsRef = useRef(options);

  const run = useCallback(async () => {
    if (!url) return;
    setLoading(true);
    setError(null);

    // cancel any in-flight request
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    try {
      const res = await fetch(url, { ...optsRef.current, signal: controller.signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      setData(json);
    } catch (err) {
      if (err.name !== "AbortError") {
        const isNetworkErr =
          err?.name === "TypeError" ||
          err?.message === "Failed to fetch" ||
          !navigator.onLine;
        setError(new Error(isNetworkErr ? "Failed to fetch" : (err.message || "Unknown error")));
      }
    } finally {
      setLoading(false);
    }
  }, [url]);

  useEffect(() => {
    run();
    return () => controllerRef.current?.abort();
  }, [run]);

  const refetch = useCallback(() => run(), [run]);
  const abort = useCallback(() => controllerRef.current?.abort(), []);

  return { data, loading, error, refetch, abort };
}
