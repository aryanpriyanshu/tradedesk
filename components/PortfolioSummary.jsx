"use client";

import { useStockStore } from "@/store/useStockStore";

// Demo current prices — in production fetch live from API
const LIVE_PRICES = {
  AAPL: 189.42,
  MSFT: 415.30,
  TSLA: 248.77,
  NVDA: 131.84,
  AMZN: 198.60,
  GOOGL: 175.10,
  META: 512.40,
};

// Calculate total market value of all holdings
export function usePortfolioStats() {
  const { cash, holdings } = useStockStore();

  let totalCost        = 0;
  let totalMarketValue = 0;

  const positions = Object.entries(holdings).map(([ticker, { shares, avgCost }]) => {
    const currentPrice = LIVE_PRICES[ticker] ?? avgCost;
    const marketValue  = shares * currentPrice;
    const costBasis    = shares * avgCost;
    const pnl          = marketValue - costBasis;
    const pnlPct       = costBasis > 0 ? (pnl / costBasis) * 100 : 0;

    totalCost        += costBasis;
    totalMarketValue += marketValue;

    return { ticker, shares, avgCost, currentPrice, marketValue, costBasis, pnl, pnlPct };
  });

  const totalPnl    = totalMarketValue - totalCost;
  const totalPnlPct = totalCost > 0 ? (totalPnl / totalCost) * 100 : 0;
  const totalValue  = cash + totalMarketValue;

  return { positions, cash, totalMarketValue, totalCost, totalPnl, totalPnlPct, totalValue };
}

function StatCard({ label, value, sub, subColor }) {
  return (
    <div className="card flex flex-col gap-1">
      <p className="text-xs text-gray-400">{label}</p>
      <p className="text-xl font-semibold text-gray-900">{value}</p>
      {sub && <p className={`text-xs font-medium ${subColor}`}>{sub}</p>}
    </div>
  );
}

export default function PortfolioSummary() {
  const { cash, totalMarketValue, totalPnl, totalPnlPct, totalValue } = usePortfolioStats();

  const pnlColor = totalPnl >= 0 ? "text-up" : "text-down";
  const pnlSign  = totalPnl >= 0 ? "+" : "";

  return (
    <div className="grid grid-cols-4 gap-3">
      <StatCard
        label="Total Portfolio Value"
        value={`$${totalValue.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
        sub="Cash + Holdings"
        subColor="text-gray-400"
      />
      <StatCard
        label="Available Cash"
        value={`$${cash.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
        sub="Ready to invest"
        subColor="text-gray-400"
      />
      <StatCard
        label="Invested Value"
        value={`$${totalMarketValue.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
        sub="Current market value"
        subColor="text-gray-400"
      />
      <StatCard
        label="Total P&amp;L"
        value={`${pnlSign}$${Math.abs(totalPnl).toFixed(2)}`}
        sub={`${pnlSign}${totalPnlPct.toFixed(2)}% all time`}
        subColor={pnlColor}
      />
    </div>
  );
}