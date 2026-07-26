export async function safeFetchJson<T = any>(url: string, options?: RequestInit): Promise<T | null> {
  try {
    const res = await fetch(url, options);
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      const text = await res.text();
      console.warn(`[safeFetchJson] Non-JSON response received from ${url}:`, text.slice(0, 100));
      return null;
    }
    return (await res.json()) as T;
  } catch (err) {
    console.error(`[safeFetchJson] Error fetching ${url}:`, err);
    return null;
  }
}
