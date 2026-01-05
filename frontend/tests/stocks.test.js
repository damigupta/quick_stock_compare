import { describe, it, expect, vi, beforeEach } from 'vitest';
import { fetchStockComparison } from '../src/api/stocks';

describe('fetchStockComparison', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it('calls the correct API endpoint', async () => {
    const mockResponse = { stocks: [], errors: [] };
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockResponse),
    });

    await fetchStockComparison('AAPL,MSFT');

    expect(fetch).toHaveBeenCalledWith(
      expect.stringContaining('/api/compare?symbols=AAPL%2CMSFT')
    );
  });

  it('returns parsed JSON response', async () => {
    const mockResponse = {
      stocks: [{ symbol: 'AAPL', name: 'Apple Inc.' }],
      errors: [],
    };
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockResponse),
    });

    const result = await fetchStockComparison('AAPL');

    expect(result).toEqual(mockResponse);
  });

  it('throws error when response is not ok', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
    });

    await expect(fetchStockComparison('AAPL')).rejects.toThrow(
      'Failed to fetch stock data'
    );
  });

});
