function formatMarketCap(value) {
  if (!value) return 'N/A';
  if (value >= 1e12) return `$${(value / 1e12).toFixed(2)}T`;
  if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`;
  if (value >= 1e6) return `$${(value / 1e6).toFixed(2)}M`;
  return `$${value.toLocaleString()}`;
}

function formatPrice(value) {
  if (value == null) return 'N/A';
  return `$${value.toFixed(2)}`;
}

function formatPercent(value) {
  if (value == null) return 'N/A';
  const sign = value >= 0 ? '+' : '';
  return `${sign}${value.toFixed(2)}%`;
}

function formatPE(value) {
  if (value == null) return 'N/A';
  return value.toFixed(2);
}

const METRICS = [
  { key: 'current_price', label: 'Current Price', format: formatPrice },
  { key: 'change_dollar', label: 'Daily Change ($)', format: (v) => v != null ? `${v >= 0 ? '+' : ''}$${v.toFixed(2)}` : 'N/A' },
  { key: 'change_percent', label: 'Daily Change (%)', format: formatPercent },
  { key: 'week_52_high', label: '52-Week High', format: formatPrice },
  { key: 'week_52_low', label: '52-Week Low', format: formatPrice },
  { key: 'market_cap', label: 'Market Cap', format: formatMarketCap },
  { key: 'pe_ratio', label: 'P/E Ratio', format: formatPE },
];

export default function MetricsTable({ stocks }) {
  if (!stocks || stocks.length === 0) return null;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <h2 className="text-lg font-semibold p-6 pb-4 text-gray-800">Key Metrics</h2>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-t border-b border-gray-200">
              <th className="text-left px-6 py-3 text-sm font-medium text-gray-500">Metric</th>
              {stocks.map((stock) => (
                <th key={stock.symbol} className="text-right px-6 py-3 text-sm font-medium text-gray-900">
                  {stock.symbol}
                  <div className="text-xs font-normal text-gray-500 truncate max-w-32">{stock.name}</div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {METRICS.map((metric, index) => (
              <tr key={metric.key} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="px-6 py-4 text-sm text-gray-600">{metric.label}</td>
                {stocks.map((stock) => {
                  const value = stock[metric.key];
                  const isChange = metric.key === 'change_dollar' || metric.key === 'change_percent';
                  const colorClass = isChange
                    ? value > 0 ? 'text-green-600' : value < 0 ? 'text-red-600' : 'text-gray-900'
                    : 'text-gray-900';

                  return (
                    <td key={stock.symbol} className={`px-6 py-4 text-sm text-right font-medium ${colorClass}`}>
                      {metric.format(value)}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
