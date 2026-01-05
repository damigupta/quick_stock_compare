const API_BASE = import.meta.env.DEV ? 'http://localhost:8000' : '';

export async function fetchStockComparison(symbols) {
  const response = await fetch(`${API_BASE}/api/compare?symbols=${encodeURIComponent(symbols)}`);
  if (!response.ok) {
    throw new Error('Failed to fetch stock data');
  }
  return response.json();
}
