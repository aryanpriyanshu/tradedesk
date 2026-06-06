"use client";

import { useStockStore } from "@/store/useStockStore";

function fmt(val, prefix = "", suffix = "") {
  if (val === undefined || val === null || isNaN(val)) return "—";
  return `${prefix}${val.toLocaleString()}${suffix}`;
}

export default function StockMetrics() {
  const quote = useStockStore((s) => s.quote);

  const metrics = [
    { label: "Open",      value: fmt(quote?.open,   "$") },
    { label: "High",      value: fmt(quote?.high,   "$") },
    { label: "Low",       value: fmt(quote?.low,    "$") },
    { label: "Volume",    value: quote?.volume ? `${(quote.volume / 1e6).toFixed(1)}M` : "—" },
    { label: "P/E Ratio", value: "29.4" },      // from fetchOverview — add as exercise
    { label: "Mkt Cap",   value: "$2.93T" },     // from fetchOverview
    { label: "52W High",  value: "$199.62" },    // from fetchOverview
    { label: "52W Low",   value: "$164.08" },    // from fetchOverview
  ];

  return (
    <div className="grid grid-cols-4 gap-2">
      {metrics.map((m) => (
        <div key={m.label} className="metric-card">
          <p className="text-xs text-gray-400 mb-1">{m.label}</p>
          <p className="text-sm font-medium text-gray-900">{m.value}</p>
        </div>
      ))}
    </div>
  );
}
