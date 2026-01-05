import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import MetricsTable from '../src/components/MetricsTable';

const mockStocks = [
  {
    symbol: 'AAPL',
    name: 'Apple Inc.',
    current_price: 150.0,
    change_percent: 1.5,
    change_dollar: 2.25,
    week_52_high: 180.0,
    week_52_low: 120.0,
    market_cap: 2500000000000,
    pe_ratio: 25.5,
    history: [],
  },
  {
    symbol: 'MSFT',
    name: 'Microsoft Corp.',
    current_price: 350.0,
    change_percent: -0.5,
    change_dollar: -1.75,
    week_52_high: 400.0,
    week_52_low: 280.0,
    market_cap: 2800000000000,
    pe_ratio: 30.2,
    history: [],
  },
];

describe('MetricsTable', () => {
  it('renders nothing when stocks array is empty', () => {
    const { container } = render(<MetricsTable stocks={[]} />);
    expect(container.firstChild).toBeNull();
  });


  it('renders table with stock symbols in header', () => {
    render(<MetricsTable stocks={mockStocks} />);

    expect(screen.getByText('AAPL')).toBeInTheDocument();
    expect(screen.getByText('MSFT')).toBeInTheDocument();
  });

  it('renders company names in header', () => {
    render(<MetricsTable stocks={mockStocks} />);

    expect(screen.getByText('Apple Inc.')).toBeInTheDocument();
    expect(screen.getByText('Microsoft Corp.')).toBeInTheDocument();
  });

  it('renders all metric labels', () => {
    render(<MetricsTable stocks={mockStocks} />);

    expect(screen.getByText('Current Price')).toBeInTheDocument();
    expect(screen.getByText('Daily Change ($)')).toBeInTheDocument();
    expect(screen.getByText('Daily Change (%)')).toBeInTheDocument();
    expect(screen.getByText('52-Week High')).toBeInTheDocument();
    expect(screen.getByText('52-Week Low')).toBeInTheDocument();
    expect(screen.getByText('Market Cap')).toBeInTheDocument();
    expect(screen.getByText('P/E Ratio')).toBeInTheDocument();
  });

  it('handles null values with N/A', () => {
    const stockWithNulls = [
      {
        symbol: 'TEST',
        name: 'Test Stock',
        current_price: 100.0,
        change_percent: 0,
        change_dollar: 0,
        week_52_high: null,
        week_52_low: null,
        market_cap: null,
        pe_ratio: null,
        history: [],
      },
    ];

    render(<MetricsTable stocks={stockWithNulls} />);

    const naElements = screen.getAllByText('N/A');
    expect(naElements.length).toBeGreaterThan(0);
  });
});
