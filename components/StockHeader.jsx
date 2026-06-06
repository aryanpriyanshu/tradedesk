"use client";

import { useStockStore } from "@/store/useStockStore";

export default function StockHeader() {
  const { selectedTicker, quote } = useStockStore();

  const price  = quote?.price    ?? "—";
  const change = quote?.change   ?? 0;
  const pct    = quote?.changePct ?? 0;
  const isUp   = change >= 0;

  return (
    <div className="flex items-start justify-between">
      <div>
        <p className="text-xs text-gray-400 mb-1">
          {selectedTicker} · NASDAQ
        </p>
        <p className="text-3xl font-semibold text-gray-900">
          {typeof price === "number" ? `$${price.toFixed(2)}` : price}
        </p>
        <div className="flex items-center gap-2 mt-2">
          <span className={isUp ? "badge-up" : "badge-down"}>
            {isUp ? "▲" : "▼"}{" "}
            {typeof change === "number"
              ? `${change >= 0 ? "+" : ""}${change.toFixed(2)} (${pct.toFixed(2)}%)`
              : "Loading…"}
          </span>
          <span className="text-xs text-gray-400">Today</span>
        </div>
      </div>

      <div className="flex gap-2">
        <button className="btn-primary">Buy</button>
        <button className="btn-secondary">Sell</button>
      </div>
    </div>
  );
}
