import pytest
from unittest.mock import patch, MagicMock
import pandas as pd
from datetime import datetime
from stock_service import get_stock_data


class TestGetStockData:
    @patch("stock_service.yf.Ticker")
    def test_returns_stock_data_for_valid_symbol(self, mock_ticker_class):
        # Setup mock
        mock_ticker = MagicMock()
        mock_ticker_class.return_value = mock_ticker

        # Mock history
        mock_history = pd.DataFrame(
            {
                "Open": [145.0, 146.0, 147.0],
                "High": [148.0, 149.0, 150.0],
                "Low": [144.0, 145.0, 146.0],
                "Close": [147.0, 148.0, 149.0],
                "Volume": [1000000, 1100000, 1200000],
            },
            index=pd.to_datetime(["2024-01-01", "2024-01-02", "2024-01-03"]),
        )
        mock_ticker.history.return_value = mock_history

        # Mock fast_info
        mock_fast_info = MagicMock()
        mock_fast_info.last_price = 150.0
        mock_fast_info.previous_close = 148.0
        mock_fast_info.market_cap = 2500000000000
        mock_ticker.fast_info = mock_fast_info

        # Mock info
        mock_ticker.info = {
            "shortName": "Apple Inc.",
            "fiftyTwoWeekHigh": 180.0,
            "fiftyTwoWeekLow": 120.0,
            "trailingPE": 25.5,
        }

        result = get_stock_data("AAPL")

        assert result is not None
        assert result["symbol"] == "AAPL"
        assert result["name"] == "Apple Inc."
        assert result["current_price"] == 150.0
        assert result["change_dollar"] == 2.0
        assert round(result["change_percent"], 2) == 1.35
        assert result["week_52_high"] == 180.0
        assert result["week_52_low"] == 120.0
        assert result["market_cap"] == 2500000000000
        assert result["pe_ratio"] == 25.5
        assert len(result["history"]) == 3

    @patch("stock_service.yf.Ticker")
    def test_returns_none_for_empty_history(self, mock_ticker_class):
        mock_ticker = MagicMock()
        mock_ticker_class.return_value = mock_ticker
        mock_ticker.history.return_value = pd.DataFrame()

        result = get_stock_data("INVALID")

        assert result is None

    @patch("stock_service.yf.Ticker")
    def test_returns_none_on_exception(self, mock_ticker_class):
        mock_ticker_class.side_effect = Exception("Network error")

        result = get_stock_data("AAPL")

        assert result is None

    @patch("stock_service.yf.Ticker")
    def test_uses_history_close_as_fallback_price(self, mock_ticker_class):
        mock_ticker = MagicMock()
        mock_ticker_class.return_value = mock_ticker

        mock_history = pd.DataFrame(
            {"Close": [147.0, 148.0, 149.0]},
            index=pd.to_datetime(["2024-01-01", "2024-01-02", "2024-01-03"]),
        )
        mock_ticker.history.return_value = mock_history

        # fast_info returns None for prices
        mock_fast_info = MagicMock()
        mock_fast_info.last_price = None
        mock_fast_info.previous_close = None
        mock_fast_info.market_cap = None
        mock_ticker.fast_info = mock_fast_info

        mock_ticker.info = {"shortName": "Test Stock"}

        result = get_stock_data("TEST")

        assert result is not None
        # Should fall back to last history close
        assert result["current_price"] == 149.0

    @patch("stock_service.yf.Ticker")
    def test_formats_history_dates_correctly(self, mock_ticker_class):
        mock_ticker = MagicMock()
        mock_ticker_class.return_value = mock_ticker

        mock_history = pd.DataFrame(
            {"Close": [100.123, 101.456]},
            index=pd.to_datetime(["2024-01-15", "2024-01-16"]),
        )
        mock_ticker.history.return_value = mock_history

        mock_fast_info = MagicMock()
        mock_fast_info.last_price = 101.46
        mock_fast_info.previous_close = 100.12
        mock_fast_info.market_cap = 1000000000
        mock_ticker.fast_info = mock_fast_info
        mock_ticker.info = {}

        result = get_stock_data("TEST")

        assert result["history"][0]["date"] == "2024-01-15"
        assert result["history"][1]["date"] == "2024-01-16"
        # Close prices should be rounded to 2 decimal places
        assert result["history"][0]["close"] == 100.12
        assert result["history"][1]["close"] == 101.46

    @patch("stock_service.yf.Ticker")
    def test_uses_symbol_as_name_fallback(self, mock_ticker_class):
        mock_ticker = MagicMock()
        mock_ticker_class.return_value = mock_ticker

        mock_history = pd.DataFrame(
            {"Close": [100.0]},
            index=pd.to_datetime(["2024-01-15"]),
        )
        mock_ticker.history.return_value = mock_history

        mock_fast_info = MagicMock()
        mock_fast_info.last_price = 100.0
        mock_fast_info.previous_close = 100.0
        mock_fast_info.market_cap = None
        mock_ticker.fast_info = mock_fast_info
        mock_ticker.info = {}  # No name info

        result = get_stock_data("XYZ")

        assert result["name"] == "XYZ"
