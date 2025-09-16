import { useEffect, useState } from "react";
import { searchModels } from "../services/sketchfabService";
import type { SketchfabModel } from "../types/sketchfab";

export function useSketchfabSearch() {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [items, setItems] = useState<SketchfabModel[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    if (!query.trim()) {
      setItems([]);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);

    searchModels(query, page)
      .then((res) => {
        if (!cancelled) setItems(res.results ?? []);
      })
      .catch((e) => !cancelled && setError(e.message))
      .finally(() => !cancelled && setLoading(false));

    return () => {
      cancelled = true;
    };
  }, [query, page]);

  return { query, setQuery, page, setPage, items, loading, error };
}
