export const apiFetch = async (url: string, init?: RequestInit) => {
  const csrf = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') ?? '';
  const response = await fetch(url, {
    ...init,
    headers: {
      ...(init?.headers ?? {}),
      'Content-Type': 'application/json',
      'X-CSRF-Token': csrf,
    },
    credentials: 'same-origin',
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message ?? 'API error');
  }
  return response.json();
};