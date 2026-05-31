import { useState, useEffect } from 'react';

const API = import.meta.env.VITE_API_URL || 'http://localhost:8000';

let cached = null;

export function usePlatformConfig() {
  const [config, setConfig] = useState(cached);

  useEffect(() => {
    if (cached) return;
    fetch(`${API}/api/platform/config`, { headers: { Accept: 'application/json' } })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data) {
          cached = data;
          setConfig(data);
        }
      })
      .catch(() => {});
  }, []);

  return config || { support_email: 'admin@tayssir.com', admin_email: 'admin@tayssir.com' };
}
