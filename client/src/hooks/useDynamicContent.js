import { useEffect, useState } from 'react';
import { fetchDynamicContent } from '../lib/api';

function extractArray(res) {
  if (!res) return [];
  if (Array.isArray(res)) return res;
  if (typeof res === 'object') {
    const firstArray = Object.values(res).find((val) => Array.isArray(val));
    if (firstArray) return firstArray;
  }
  return [];
}

export function useDynamicContent(endpoint, _unusedFallback, mapItem) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchDynamicContent(endpoint)
      .then((res) => {
        if (!active || !res) return;
        const list = extractArray(res);
        setItems(mapItem ? list.map(mapItem) : list);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [endpoint]);

  return { items, loading };
}
