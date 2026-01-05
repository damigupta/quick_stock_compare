"""Integration tests that hit the real yfinance API."""

import pytest
from fastapi.testclient import TestClient
from main import app

client = TestClient(app)


class TestIntegration:
    @pytest.mark.integration
    def test_compare_real_stocks(self):
        """Test comparing real stocks returns valid data structure."""
        response = client.get("/api/compare?symbols=AAPL,MSFT")

        assert response.status_code == 200
        data = response.json()

        assert "stocks" in data
        assert "errors" in data
        assert len(data["stocks"]) == 2

        for stock in data["stocks"]:
            assert "symbol" in stock
            assert "name" in stock
            assert "current_price" in stock
            assert "history" in stock
            assert stock["current_price"] > 0
            assert len(stock["history"]) > 0

    @pytest.mark.integration
    def test_invalid_ticker_returns_error(self):
        """Test that invalid tickers are reported in errors array."""
        response = client.get("/api/compare?symbols=AAPL,INVALIDTICKER123")

        assert response.status_code == 200
        data = response.json()

        assert len(data["stocks"]) == 1
        assert data["stocks"][0]["symbol"] == "AAPL"
        assert any("INVALIDTICKER123" in err for err in data["errors"])
