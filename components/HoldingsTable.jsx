"use client";

import { usePortfolioStats } from "@/components/PortfolioSummary";
import { useStockStore } from "@/store/useStockStore";

export default function HoldingsTable() {
  const { positions } = usePortfolioStats();
  const setSelectedTicker = useStockStore((s) => s.setSelectedTicker);

  if (positions.length === 0) {
    return (
      <div className="card flex flex-col items-center justify-center py-12 text-center gap-2">
        <p className="text-2xl">📭</p>
        <p className="text-sm font-medium text-gray-700">No holdings yet</p>
        <p className="text-xs text-gray-400">
          Go to the{" "}
          <a href="/" className="text-brand-500 underline">Dashboard</a>
          {" "}and place a buy order to get started.
        </p>
      </div>
    );
  }

  return (
    <div className="card overflow-hidden">
      <p className="text-sm font-semibold text-gray-700 mb-4">Holdings</p>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 text-xs text-gray-400 text-left">
              <th className="pb-2 font-medium">Ticker</th>
              <th className="pb-2 font-medium text-right">Shares</th>
              <th className="pb-2 font-medium text-right">Avg Cost</th>
              <th className="pb-2 font-medium text-right">Current Price</th>
              <th className="pb-2 font-medium text-right">Market Value</th>
              <th className="pb-2 font-medium text-right">P&amp;L ($)</th>
              <th className="pb-2 font-medium text-right">P&amp;L (%)</th>
              <th className="pb-2 font-medium text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {positions.map((pos) => {
              const isUp = pos.pnl >= 0;
              return (
                <tr
                  key={pos.ticker}
                  className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
                >
                  {/* Ticker */}
                  <td className="py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-brand-50 text-brand-500
                                      flex items-center justify-center text-xs font-semibold">
                        {pos.ticker.slice(0, 2)}
                      </div>
                      <span className="font-semibold text-gray-900">{pos.ticker}</span>
                    </div>
                  </td>

                  {/* Shares */}
                  <td className="py-3 text-right text-gray-700">{pos.shares}</td>

                  {/* Avg cost */}
                  <td className="py-3 text-right text-gray-700">
                    ${pos.avgCost.toFixed(2)}
                  </td>

                  {/* Current price */}
                  <td className="py-3 text-right text-gray-900 font-medium">
                    ${pos.currentPrice.toFixed(2)}
                  </td>

                  {/* Market value */}
                  <td className="py-3 text-right text-gray-900 font-medium">
                    ${pos.marketValue.toFixed(2)}
                  </td>

                  {/* P&L $ */}
                  <td className={`py-3 text-right font-medium ${isUp ? "text-up" : "text-down"}`}>
                    {isUp ? "+" : ""}${pos.pnl.toFixed(2)}
                  </td>

                  {/* P&L % */}
                  <td className="py-3 text-right">
                    <span className={isUp ? "badge-up" : "badge-down"}>
                      {isUp ? "▲" : "▼"} {Math.abs(pos.pnlPct).toFixed(2)}%
                    </span>
                  </td>

                  {/* Action */}
                  <td className="py-3 text-right">
                    <a
                      href="/"
                      onClick={() => setSelectedTicker(pos.ticker)}
                      className="text-xs text-brand-500 hover:underline font-medium"
                    >
                      Trade →
                    </a>
                  </td>
                </tr>
              );
            })}
          </tbody>

          {/* Totals row */}
          <tfoot>
            <tr className="border-t border-gray-200 bg-gray-50 text-xs font-semibold text-gray-700">
              <td className="py-2 px-1" colSpan={4}>Total</td>
              <td className="py-2 text-right">
                ${positions.reduce((s, p) => s + p.marketValue, 0).toFixed(2)}
              </td>
              <td className={`py-2 text-right ${
                positions.reduce((s, p) => s + p.pnl, 0) >= 0 ? "text-up" : "text-down"
              }`}>
                {positions.reduce((s, p) => s + p.pnl, 0) >= 0 ? "+" : ""}
                ${positions.reduce((s, p) => s + p.pnl, 0).toFixed(2)}
              </td>
              <td colSpan={2} />
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}