import { useCallback, useEffect, useRef, useState } from "react";
import { api } from "../api/client";

export function useApiResource(path, fallback, options = {}) {
  const [data, setData] = useState(fallback);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const fallbackRef = useRef(fallback);
  const paramsKey = JSON.stringify(options.params || {});

  const load = useCallback(async () => {
    try {
      setLoading(true);
      const params = options.params || {};
      const { data: payload } = await api.get(path, { params });
      setData(options.select ? options.select(payload) : payload);
      setError(null);
    } catch (err) {
      setData(fallbackRef.current);
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [options.select, paramsKey, path]);

  useEffect(() => {
    load();
  }, [load]);

  return { data, setData, loading, error, reload: load };
}
