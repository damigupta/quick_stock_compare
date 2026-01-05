import yfinance as yf
from datetime import datetime, timedelta


def get_stock_data(symbol: str) -> dict | None:
    """Fetch stock data from yfinance for a given symbol."""
    try:
        ticker = yf.Ticker(symbol)
        print(f"{ticker=}")

        # Get 1 month history first - this is the most reliable check
        end = datetime.now()
        start = end - timedelta(days=30)
        hist = ticker.history(start=start, end=end)
        print(f"{hist=}")

        # If no history data, ticker is invalid
        if hist.empty:
            return None

        # Format history data
        history = [
            {"date": date.strftime("%Y-%m-%d"), "close": round(row["Close"], 2)}
            for date, row in hist.iterrows()
        ]

        # Use fast_info for basic metrics (uses attribute access, not dict)
        fi = ticker.fast_info
        print(f"{fi=}")

        current_price = getattr(fi, 'last_price', None) or hist["Close"].iloc[-1]
        previous_close = getattr(fi, 'previous_close', None) or current_price

        change_dollar = round(current_price - previous_close, 2)
        change_percent = round((change_dollar / previous_close) * 100, 2) if previous_close else 0

        # Get additional info for name and other metrics
        info = ticker.info

        return {
            "symbol": symbol,
            "name": info.get("shortName") or info.get("longName") or symbol,
            "current_price": round(current_price, 2),
            "change_percent": change_percent,
            "change_dollar": change_dollar,
            "week_52_high": info.get("fiftyTwoWeekHigh"),
            "week_52_low": info.get("fiftyTwoWeekLow"),
            "market_cap": getattr(fi, 'market_cap', None) or info.get("marketCap"),
            "pe_ratio": info.get("trailingPE"),
            "history": history,
        }
    except Exception as e:
        print(f"Error fetching {symbol}: {e}")
        return None
