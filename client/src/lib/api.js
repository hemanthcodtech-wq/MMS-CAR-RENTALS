const API_BASE =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.PROD ? 'https://mms-car-rentals-3cor.vercel.app' : '');

export async function apiRequest(path, options = {}) {
  const url = `${API_BASE}${path}`;
  const res = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || `Request failed with status ${res.status}`);
  }
  return data;
}

export async function submitBookingEnquiry(payload) {
  return apiRequest('/api/bookings', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function submitContactQuery(payload) {
  return apiRequest('/api/queries', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function fetchDynamicContent(section) {
  try {
    const path = section ? `/api/content/${section}` : '/api/content';
    const data = await apiRequest(path);
    return data?.data || data || null;
  } catch {
    return null;
  }
}
