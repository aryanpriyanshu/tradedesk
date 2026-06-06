// store/useStockStore.js
// Global state for the entire app using Zustand.
// Think of this as the "memory" of your app — it stores the current
// selected stock, price data, watchlist, portfolio, and orders.

import { create } from "zustand";

const INITIAL_CASH = 10000; // Paper trading starting balance

export const useStockStore = create((set, get) => ({
  // ── Selected stock ──────────────────────────────────────────────
  selectedTicker: "AAPL",
  setSelectedTicker: (ticker) => set({ selectedTicker: ticker }),

  // ── Live quote data (price, change, volume etc.) ────────────────
  quote: null,
  setQuote: (quote) => set({ quote }),

  // ── Chart data array: [{time, price}] ───────────────────────────
  chartData: [],
  setChartData: (chartData) => set({ chartData }),

  // ── Watchlist: array of ticker strings ──────────────────────────
  watchlist: ["AAPL", "MSFT", "TSLA", "NVDA", "AMZN"],
  addToWatchlist: (ticker) =>
    set((state) => ({
      watchlist: state.watchlist.includes(ticker)
        ? state.watchlist
        : [...state.watchlist, ticker.toUpperCase()],
    })),
  removeFromWatchlist: (ticker) =>
    set((state) => ({
      watchlist: state.watchlist.filter((t) => t !== ticker),
    })),

  // ── Paper trading portfolio ──────────────────────────────────────
  cash: INITIAL_CASH,
  // holdings: { AAPL: { shares: 10, avgCost: 185.00 }, ... }
  holdings: {},

  // ── Order history ────────────────────────────────────────────────
  orders: [],

  // ── Place a buy or sell order ────────────────────────────────────
  placeOrder: ({ ticker, side, qty, price }) => {
    const { cash, holdings, orders } = get();
    const total = qty * price;

    if (side === "buy") {
      if (total > cash) return { ok: false, error: "Insufficient funds" };

      const existing = holdings[ticker] || { shares: 0, avgCost: 0 };
      const newShares = existing.shares + qty;
      const newAvgCost =
        (existing.shares * existing.avgCost + total) / newShares;

      set({
        cash: cash - total,
        holdings: {
          ...holdings,
          [ticker]: { shares: newShares, avgCost: newAvgCost },
        },
        orders: [
          { id: Date.now(), ticker, side, qty, price, total, at: new Date().toISOString() },
          ...orders,
        ],
      });
      return { ok: true };
    }

    if (side === "sell") {
      const pos = holdings[ticker];
      if (!pos || pos.shares < qty)
        return { ok: false, error: "Not enough shares" };

      const newShares = pos.shares - qty;
      const updatedHoldings = { ...holdings };
      if (newShares === 0) delete updatedHoldings[ticker];
      else updatedHoldings[ticker] = { ...pos, shares: newShares };

      set({
        cash: cash + total,
        holdings: updatedHoldings,
        orders: [
          { id: Date.now(), ticker, side, qty, price, total, at: new Date().toISOString() },
          ...orders,
        ],
      });
      return { ok: true };
    }

    return { ok: false, error: "Unknown order side" };
  },
}));
