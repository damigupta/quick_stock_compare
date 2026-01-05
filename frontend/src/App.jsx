import { useState } from 'react';
import TickerInput from './components/TickerInput';
import PriceChart from './components/PriceChart';
import MetricsTable from './components/MetricsTable';
import { fetchStockComparison } from './api/stocks';

export default function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleCompare = async (symbols) => {
    setLoading(true);
    setError(null);

    try {
      const result = await fetchStockComparison(symbols);
      setData(result);
    } catch (err) {
      setError(err.message);
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Stock Compare</h1>
          <p className="text-gray-600 mt-2">Compare up to 3 stocks side-by-side</p>
        </header>

        <TickerInput onSubmit={handleCompare} loading={loading} />

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        {data?.errors?.length > 0 && (
          <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 px-4 py-3 rounded-lg mb-6">
            {data.errors.map((err, i) => (
              <div key={i}>{err}</div>
            ))}
          </div>
        )}

        {data?.stocks?.length > 0 && (
          <>
            <PriceChart stocks={data.stocks} />
            <MetricsTable stocks={data.stocks} />
          </>
        )}

        {!loading && !data && (
          <div className="text-center py-16 text-gray-500">
            Enter stock symbols above to compare
          </div>
        )}
      </div>
    </div>
  );
}
