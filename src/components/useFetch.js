import { useState, useEffect } from "react";

function useFetch(url) {
  const [result, setResult] = useState({
    data: null,
    error: null,
    url: null,
  });
  const isCurrentUrl = result.url === url;
  const data = isCurrentUrl ? result.data : null;
  const error = isCurrentUrl ? result.error : null;
  const loading = !isCurrentUrl;

  useEffect(() => {
    const controller = new AbortController();

    async function fetchData() {
      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        if (!controller.signal.aborted) {
          setResult({ data, error: null, url });
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setResult({ data: null, error, url });
        }
      }
    }
    fetchData();
    return () => {
      controller.abort();
    };
  }, [url]);
  return { data, loading, error };
}

export default useFetch;
