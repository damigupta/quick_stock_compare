import { useState } from 'react';

export default function TickerInput({ onSubmit, loading }) {
  const [symbols, setSymbols] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (symbols.trim()) {
      onSubmit(symbols.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3 mb-8">
      <input
        type="text"
        value={symbols}
        onChange={(e) => setSymbols(e.target.value)}
        placeholder="Enter comma-separated symbols (e.g., AAPL, GOOGL, MSFT)"
        className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        disabled={loading}
      />
      <button
        type="submit"
        disabled={loading || !symbols.trim()}
        className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
      >
        {loading ? 'Loading...' : 'Compare'}
      </button>
    </form>
  );
}
