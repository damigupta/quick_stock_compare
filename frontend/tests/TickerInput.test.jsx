import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import TickerInput from '../src/components/TickerInput';

describe('TickerInput', () => {
  it('renders input and button', () => {
    render(<TickerInput onSubmit={() => {}} loading={false} />);

    expect(screen.getByPlaceholderText(/comma-separated/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /compare/i })).toBeInTheDocument();
  });

  it('calls onSubmit with input value when form is submitted', () => {
    const mockOnSubmit = vi.fn();
    render(<TickerInput onSubmit={mockOnSubmit} loading={false} />);

    const input = screen.getByPlaceholderText(/comma-separated/i);
    fireEvent.change(input, { target: { value: 'AAPL, MSFT' } });
    fireEvent.click(screen.getByRole('button', { name: /compare/i }));

    expect(mockOnSubmit).toHaveBeenCalledWith('AAPL, MSFT');
  });

  it('trims whitespace from input before submitting', () => {
    const mockOnSubmit = vi.fn();
    render(<TickerInput onSubmit={mockOnSubmit} loading={false} />);

    const input = screen.getByPlaceholderText(/comma-separated/i);
    fireEvent.change(input, { target: { value: '  AAPL  ' } });
    fireEvent.click(screen.getByRole('button', { name: /compare/i }));

    expect(mockOnSubmit).toHaveBeenCalledWith('AAPL');
  });


  it('shows "Loading..." text when loading', () => {
    render(<TickerInput onSubmit={() => {}} loading={true} />);

    expect(screen.getByRole('button', { name: /loading/i })).toBeInTheDocument();
  });

  it('button is disabled when input is empty or whitespace', () => {
    render(<TickerInput onSubmit={() => {}} loading={false} />);

    const button = screen.getByRole('button', { name: /compare/i });
    expect(button).toBeDisabled();

    const input = screen.getByPlaceholderText(/comma-separated/i);
    fireEvent.change(input, { target: { value: '   ' } });
    expect(button).toBeDisabled();
  });
});
