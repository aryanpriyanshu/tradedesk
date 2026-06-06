# TradeDesk — Stock Trading App

A beginner-friendly paper trading dashboard built with **Next.js 14**, **Tailwind CSS**, **Recharts**, and **Zustand**.

---

## Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Add your API key
```bash
cp .env.local.example .env.local
# Open .env.local and paste your Alpha Vantage key
```
Get a FREE key at: https://www.alphavantage.co/support/#api-key

### 3. Run the dev server
```bash
npm run dev
```
Open http://localhost:3000

---

## Project Structure

```
tradedesk/
├── app/
│   ├── layout.jsx          # Root HTML layout
│   ├── globals.css         # Tailwind + custom classes
│   └── page.jsx            # Main dashboard page
│
├── components/
│   ├── Sidebar.jsx         # Left navigation
│   ├── TopBar.jsx          # Search bar + market status
│   ├── StockHeader.jsx     # Price + buy/sell buttons
│   ├── StockChart.jsx      # Recharts area chart
│   ├── StockMetrics.jsx    # Open, high, low, volume grid
│   ├── Watchlist.jsx       # Right panel watchlist
│   └── OrderPanel.jsx      # Buy/sell order form
│
├── lib/
│   └── api.js              # Alpha Vantage API helpers
│
├── store/
│   └── useStockStore.js    # Zustand global state
│
├── .env.local.example      # Environment variable template
└── tailwind.config.js
```

---

## Tech Stack

| Tool | Why |
|------|-----|
| **Next.js 14** | React framework with routing + API routes |
| **Tailwind CSS** | Utility-first styling |
| **Recharts** | Stock price charts |
| **Zustand** | Simple global state (portfolio, watchlist) |
| **Alpha Vantage** | Free real-time stock data API |
| **Axios** | HTTP requests |

---

## Next Steps (When You're Ready)

1. **Add a Portfolio page** — show holdings table using `useStockStore().holdings`
2. **Add a Database** — use Prisma + PostgreSQL to save orders permanently
3. **Add Authentication** — use NextAuth.js to support multiple users
4. **Upgrade to WebSockets** — use Polygon.io for live streaming prices
5. **Add Candlestick charts** — swap Recharts for TradingView Lightweight Charts

---

## VS Code Extensions to Install

- **ES7+ React/Redux/React-Native snippets** — fast component creation
- **Tailwind CSS IntelliSense** — autocomplete for Tailwind classes
- **Prettier** — auto-format on save
- **ESLint** — catch bugs early
- **Thunder Client** — test APIs inside VS Code
- **Error Lens** — see errors inline
- **GitLens** — better git history

---

## API Rate Limits (Free Tier)

Alpha Vantage free tier allows **25 requests/day**. During development:
- The app uses demo/fallback data when no key is set
- You can cache responses in `localStorage` to save API calls
- Upgrade to a paid plan for unlimited requests in production
