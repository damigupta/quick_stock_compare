# Quick Stock Compare

A full-stack application for comparing 2-3 stocks side-by-side with price charts and key metrics.

## Features

- Compare up to 3 stocks simultaneously
- 1-month historical price chart with overlaid comparison
- Key metrics table including:
  - Current price and daily change
  - 52-week high/low
  - Market cap
  - P/E ratio
- Error handling for invalid tickers

## Tech Stack

| Layer | Technology |
|-------|------------|
| Backend | FastAPI + yfinance |
| Frontend | React + Vite |
| Charts | Recharts |
| Styling | Tailwind CSS |
| Container | Docker Compose |

## Quick Start

### Using Docker (recommended)

```bash
docker-compose up --build
```

Then open http://localhost:5173

### Manual Development

**Backend:**
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

## API

### `GET /api/compare?symbols=AAPL,GOOGL,MSFT`

Returns stock data for comparison including current metrics and 30-day price history.

**Response:**
```json
{
  "stocks": [
    {
      "symbol": "AAPL",
      "name": "Apple Inc.",
      "current_price": 178.52,
      "change_percent": 1.23,
      "change_dollar": 2.17,
      "week_52_high": 199.62,
      "week_52_low": 143.90,
      "market_cap": 2780000000000,
      "pe_ratio": 28.5,
      "history": [...]
    }
  ],
  "errors": []
}
```

## Testing

**Backend:**
```bash
cd backend
pip install -r requirements.txt
pytest tests/ -v
```

**Frontend:**
```bash
cd frontend
npm install
npm run test:run
```

## Project Structure

```
├── docker-compose.yml
├── backend/
│   ├── Dockerfile
│   ├── requirements.txt
│   ├── main.py
│   ├── stock_service.py
│   └── tests/
│       ├── test_main.py
│       └── test_stock_service.py
└── frontend/
    ├── Dockerfile
    ├── package.json
    ├── src/
    │   ├── App.jsx
    │   ├── components/
    │   │   ├── TickerInput.jsx
    │   │   ├── PriceChart.jsx
    │   │   └── MetricsTable.jsx
    │   └── api/
    │       └── stocks.js
    └── tests/
        ├── setup.js
        ├── TickerInput.test.jsx
        ├── MetricsTable.test.jsx
        └── stocks.test.js
```

## Notes

- yfinance is rate-limited and not real-time; suitable for demos, not production
