from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
from stock_service import get_stock_data

app = FastAPI(title="Stock Comparison API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["GET"],
    allow_headers=["*"],
)


@app.get("/api/compare")
async def compare_stocks(symbols: str = Query(..., description="Comma-separated stock symbols")):
    """Compare 2-3 stocks by symbol."""
    symbol_list = [s.strip().upper() for s in symbols.split(",")][:3]

    stocks = []
    errors = []

    for symbol in symbol_list:
        if not symbol:
            continue
        print(f"getting stock data for {symbol=}")
        data = get_stock_data(symbol)
        if data:
            stocks.append(data)
        else:
            errors.append(f"{symbol}: not found")

    return {"stocks": stocks, "errors": errors}


@app.get("/health")
async def health_check():
    return {"status": "healthy"}
