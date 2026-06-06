"use client";

import { useStockStore } from "@/store/useStockStore";

export default function OrdersStats() {
  const orders = useStockStore((s) => s.orders);

  const totalOrders = orders.length;
  const buyOrders   = orders.filter((o) => o.side === "buy");
  const sellOrders  = orders.filter((o) => o.side === "sell");
  const totalSpent  = buyOrders.reduce((s, o) => s + o.total, 0);
  const totalEarned = sellOrders.reduce((s, o) => s + o.total, 0);

  const stats = [
    { label: "Total Orders",   value: totalOrders,              format: "number" },
    { label: "Buy Orders",     value: buyOrders.length,         format: "number", color: "text-brand-500" },
    { label: "Sell Orders",    value: sellOrders.length,        format: "number", color: "text-down" },
    { label: "Total Invested", value: totalSpent,               format: "money" },
  ];

  return (
    <div className="grid grid-cols-4 gap-3">
      {stats.map((s) => (
        <div key={s.label} className="card">
          <p className="text-xs text-gray-400 mb-1">{s.label}</p>
          <p className={`text-xl font-semibold ${s.color ?? "text-gray-900"}`}>
            {s.format === "money"
              ? `$${s.value.toLocaleString("en-US", { minimumFractionDigits: 2 })}`
              : s.value}
          </p>
        </div>
      ))}
    </div>
  );
}