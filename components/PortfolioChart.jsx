"use client";

import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import { usePortfolioStats } from "@/components/PortfolioSummary";
import { useStockStore } from "@/store/useStockStore";

const COLORS = ["#185FA5", "#3B7DD8", "#60A5FA", "#93C5FD", "#BFDBFE", "#DBEAFE"];

export default function PortfolioChart() {
  const { positions, cash, totalValue } = usePortfolioStats();

  // Build pie data: one slice per holding + cash
  const pieData = [
    ...positions.map((p) => ({
      name: p.ticker,
      value: parseFloat(p.marketValue.toFixed(2)),
    })),
    { name: "Cash", value: parseFloat(cash.toFixed(2)) },
  ].filter((d) => d.value > 0);

  if (pieData.length === 0) {
    return (
      <div className="card flex items-center justify-center h-40 text-sm text-gray-400">
        No holdings yet — place a buy order to see your allocation.
      </div>
    );
  }

  return (
    <div className="card">
      <p className="text-sm font-semibold text-gray-700 mb-4">Portfolio Allocation</p>
      <div className="flex items-center gap-8">
        {/* Donut chart */}
        <ResponsiveContainer width={200} height={180}>
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={80}
              paddingAngle={3}
              dataKey="value"
            >
              {pieData.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              formatter={(val) => [`$${val.toFixed(2)}`, ""]}
              contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #e5e7eb" }}
            />
          </PieChart>
        </ResponsiveContainer>

        {/* Legend */}
        <div className="flex flex-col gap-2 flex-1">
          {pieData.map((item, i) => {
            const pct = totalValue > 0 ? ((item.value / totalValue) * 100).toFixed(1) : 0;
            return (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ background: COLORS[i % COLORS.length] }}
                  />
                  <span className="text-xs text-gray-700 font-medium">{item.name}</span>
                </div>
                <div className="text-right">
                  <span className="text-xs text-gray-900 font-medium">${item.value.toFixed(2)}</span>
                  <span className="text-xs text-gray-400 ml-2">{pct}%</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}