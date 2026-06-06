"use client";

import { useState } from "react";
import {
  AreaChart, Area, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid,
} from "recharts";
import { useStockStore } from "@/store/useStockStore";

const TABS = ["1D", "5D", "1M", "3M", "1Y"];

// Custom tooltip that shows price on hover
function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs shadow-sm">
      <p className="text-gray-400">{label}</p>
      <p className="font-semibold text-gray-900">${payload[0].value.toFixed(2)}</p>
    </div>
  );
}

export default function StockChart() {
  const [activeTab, setActiveTab] = useState("1D");
  const chartData = useStockStore((s) => s.chartData);

  // Fallback demo data so the chart never looks empty
  const data = chartData.length > 0
    ? chartData
    : Array.from({ length: 30 }, (_, i) => ({
        time: `${9 + Math.floor(i / 2)}:${i % 2 === 0 ? "00" : "30"}`,
        price: 185 + Math.random() * 8,
      }));

  const minPrice = Math.min(...data.map((d) => d.price)) - 1;
  const maxPrice = Math.max(...data.map((d) => d.price)) + 1;

  return (
    <div className="card">
      {/* Time range tabs */}
      <div className="flex gap-1 mb-4 border-b border-gray-100 pb-3">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`text-xs px-3 py-1 rounded-md transition-colors ${
              activeTab === tab
                ? "bg-brand-50 text-brand-500 font-medium"
                : "text-gray-400 hover:text-gray-700"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Recharts area chart */}
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={data} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#185FA5" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#185FA5" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
          <XAxis
            dataKey="time"
            tick={{ fontSize: 10, fill: "#9ca3af" }}
            tickLine={false}
            axisLine={false}
            interval="preserveStartEnd"
          />
          <YAxis
            domain={[minPrice, maxPrice]}
            tick={{ fontSize: 10, fill: "#9ca3af" }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v) => `$${v.toFixed(0)}`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="price"
            stroke="#185FA5"
            strokeWidth={1.5}
            fill="url(#priceGradient)"
            dot={false}
            activeDot={{ r: 4, fill: "#185FA5" }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
