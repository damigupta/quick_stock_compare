import pytest
from unittest.mock import patch, MagicMock
from fastapi.testclient import TestClient
from main import app

client = TestClient(app)


class TestHealthEndpoint:
    def test_health_check(self):
        response = client.get("/health")
        assert response.status_code == 200
        assert response.json() == {"status": "healthy"}


class TestCompareEndpoint:
    @patch("main.get_stock_data")
    def test_compare_single_stock(self, mock_get_stock_data):
        mock_get_stock_data.return_value = {
            "symbol": "AAPL",
            "name": "Apple Inc.",
            "current_price": 150.00,
            "change_percent": 1.5,
            "change_dollar": 2.25,
            "week_52_high": 180.00,
            "week_52_low": 120.00,
            "market_cap": 2500000000000,
            "pe_ratio": 25.5,
            "history": [{"date": "2024-01-01", "close": 150.00}],
        }

        response = client.get("/api/compare?symbols=AAPL")
        assert response.status_code == 200
        data = response.json()
        assert len(data["stocks"]) == 1
        assert data["stocks"][0]["symbol"] == "AAPL"
        assert data["errors"] == []

    @patch("main.get_stock_data")
    def test_compare_multiple_stocks(self, mock_get_stock_data):
        def side_effect(symbol):
            return {
                "symbol": symbol,
                "name": f"{symbol} Inc.",
                "current_price": 100.00,
                "change_percent": 1.0,
                "change_dollar": 1.00,
                "week_52_high": 150.00,
                "week_52_low": 80.00,
                "market_cap": 1000000000000,
                "pe_ratio": 20.0,
                "history": [],
            }

        mock_get_stock_data.side_effect = side_effect

        response = client.get("/api/compare?symbols=AAPL,MSFT,GOOGL")
        assert response.status_code == 200
        data = response.json()
        assert len(data["stocks"]) == 3
        assert data["errors"] == []

    @patch("main.get_stock_data")
    def test_compare_invalid_stock(self, mock_get_stock_data):
        mock_get_stock_data.return_value = None

        response = client.get("/api/compare?symbols=INVALID")
        assert response.status_code == 200
        data = response.json()
        assert len(data["stocks"]) == 0
        assert "INVALID: not found" in data["errors"]

    def test_compare_missing_symbols_param(self):
        response = client.get("/api/compare")
        assert response.status_code == 422  # Validation error


    @patch("main.get_stock_data")
    def test_symbols_are_trimmed(self, mock_get_stock_data):
        mock_get_stock_data.return_value = None

        client.get("/api/compare?symbols=  AAPL  ,  MSFT  ")
        calls = [call[0][0] for call in mock_get_stock_data.call_args_list]
        assert calls == ["AAPL", "MSFT"]
