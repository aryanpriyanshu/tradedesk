"use client";

import { useStockStore } from "@/store/useStockStore";

// Demo prices — in production these come from fetchQuote for each ticker
const DEMO_PRICES = {
  AAPL: { price: 189.42, pct: 1.25 },
  MSFT: { price: 415.30, pct: 0.82 },
  TSLA: { price: 248.77, pct: -1.43 },
  NVDA: { price: 131.84, pct: 3.17 },
  AMZN: { price: 198.60, pct: -0.34 },
};

export default function Watchlist() {
  const { watchlist, setSelectedTicker, selectedTicker } = useStockStore();

  return (
    <div className="border-b border-gray-100 p-4">
      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">
        Watchlist
      </p>

      <ul className="flex flex-col gap-0">
        {watchlist.map((ticker) => {
          const data  = DEMO_PRICES[ticker] ?? { price: 0, pct: 0 };
          const isUp  = data.pct >= 0;
          const isSelected = ticker === selectedTicker;

          return (
            <li
              key={ticker}
              onClick={() => setSelectedTicker(ticker)}
              className={`flex justify-between items-center py-2 px-1 rounded-lg cursor-pointer
                          border border-transparent transition-colors
                          ${isSelected
                            ? "bg-brand-50 border-brand-100"
                            : "hover:bg-gray-50"}`}
            >
              <div>
                <p className="text-xs font-semibold text-gray-900">{ticker}</p>
                <p className="text-xs text-gray-400">{ticker}</p>
              </div>
              <div className="text-right">
                <p className="text-xs font-semibold text-gray-900">
                  ${data.price.toFixed(2)}
                </p>
                <p className={`text-xs ${isUp ? "text-up" : "text-down"}`}>
                  {isUp ? "+" : ""}{data.pct.toFixed(2)}%
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
