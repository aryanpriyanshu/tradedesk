"use client";

import { useState } from "react";
import { useStockStore } from "@/store/useStockStore";

// Format ISO date string to readable format e.g. "Jun 1, 2026 · 3:45 PM"
function formatDate(isoString) {
  const d = new Date(isoString);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
    + " · "
    + d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
}

export default function OrdersTable() {
  const orders = useStockStore((s) => s.orders);

  const [search,    setSearch]    = useState("");   // filter by ticker
  const [sideFilter, setSide]     = useState("all"); // "all" | "buy" | "sell"
  const [sortField,  setSort]     = useState("at");  // field to sort by
  const [sortAsc,    setSortAsc]  = useState(false); // ascending or descending

  // ── Filter ──────────────────────────────────────────────────────────────────
  const filtered = orders
    .filter((o) => {
      const matchTicker = o.ticker.toLowerCase().includes(search.toLowerCase());
      const matchSide   = sideFilter === "all" || o.side === sideFilter;
      return matchTicker && matchSide;
    })
    .sort((a, b) => {
      let aVal = a[sortField];
      let bVal = b[sortField];
      if (sortField === "at") { aVal = new Date(aVal); bVal = new Date(bVal); }
      if (aVal < bVal) return sortAsc ? -1 : 1;
      if (aVal > bVal) return sortAsc ? 1 : -1;
      return 0;
    });

  function toggleSort(field) {
    if (sortField === field) setSortAsc(!sortAsc);
    else { setSort(field); setSortAsc(false); }
  }

  function SortIcon({ field }) {
    if (sortField !== field) return <span className="text-gray-300 ml-1">↕</span>;
    return <span className="text-brand-500 ml-1">{sortAsc ? "↑" : "↓"}</span>;
  }

  // ── Empty state ──────────────────────────────────────────────────────────────
  if (orders.length === 0) {
    return (
      <div className="card flex flex-col items-center justify-center py-16 text-center gap-2">
        <p className="text-3xl">📭</p>
        <p className="text-sm font-medium text-gray-700">No orders yet</p>
        <p className="text-xs text-gray-400">
          Go to the{" "}
          <a href="/" className="text-brand-500 underline">Dashboard</a>
          {" "}and place your first buy order.
        </p>
      </div>
    );
  }

  return (
    <div className="card overflow-hidden">
      {/* ── Filters bar ── */}
      <div className="flex items-center gap-3 mb-4">
        {/* Search */}
        <div className="flex items-center gap-2 bg-gray-50 border border-gray-200
                        rounded-lg px-3 py-2 flex-1 max-w-xs">
          <span className="text-gray-400 text-sm">🔍</span>
          <input
            className="bg-transparent text-sm text-gray-800 outline-none w-full placeholder:text-gray-400"
            placeholder="Search ticker…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Side filter */}
        <div className="flex border border-gray-200 rounded-lg overflow-hidden text-xs">
          {["all", "buy", "sell"].map((s) => (
            <button
              key={s}
              onClick={() => setSide(s)}
              className={`px-3 py-2 capitalize transition-colors ${
                sideFilter === s
                  ? "bg-brand-500 text-white font-medium"
                  : "text-gray-500 hover:bg-gray-50"
              }`}
            >
              {s === "all" ? "All" : s === "buy" ? "Buys" : "Sells"}
            </button>
          ))}
        </div>

        <p className="text-xs text-gray-400 ml-auto">{filtered.length} orders</p>
      </div>

      {/* ── Table ── */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 text-xs text-gray-400 text-left">
              <th className="pb-2 font-medium">
                <button onClick={() => toggleSort("ticker")} className="flex items-center hover:text-gray-700">
                  Ticker <SortIcon field="ticker" />
                </button>
              </th>
              <th className="pb-2 font-medium">Side</th>
              <th className="pb-2 font-medium text-right">
                <button onClick={() => toggleSort("qty")} className="flex items-center ml-auto hover:text-gray-700">
                  Shares <SortIcon field="qty" />
                </button>
              </th>
              <th className="pb-2 font-medium text-right">
                <button onClick={() => toggleSort("price")} className="flex items-center ml-auto hover:text-gray-700">
                  Price <SortIcon field="price" />
                </button>
              </th>
              <th className="pb-2 font-medium text-right">
                <button onClick={() => toggleSort("total")} className="flex items-center ml-auto hover:text-gray-700">
                  Total <SortIcon field="total" />
                </button>
              </th>
              <th className="pb-2 font-medium text-right">
                <button onClick={() => toggleSort("at")} className="flex items-center ml-auto hover:text-gray-700">
                  Date &amp; Time <SortIcon field="at" />
                </button>
              </th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((order) => (
              <tr
                key={order.id}
                className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
              >
                {/* Ticker */}
                <td className="py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-brand-50 text-brand-500
                                    flex items-center justify-center text-xs font-semibold">
                      {order.ticker.slice(0, 2)}
                    </div>
                    <span className="font-semibold text-gray-900">{order.ticker}</span>
                  </div>
                </td>

                {/* Side badge */}
                <td className="py-3">
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-md ${
                    order.side === "buy"
                      ? "bg-brand-50 text-brand-500"
                      : "bg-down-bg text-down"
                  }`}>
                    {order.side === "buy" ? "▲ BUY" : "▼ SELL"}
                  </span>
                </td>

                {/* Shares */}
                <td className="py-3 text-right text-gray-700">{order.qty}</td>

                {/* Price */}
                <td className="py-3 text-right text-gray-700">${order.price.toFixed(2)}</td>

                {/* Total */}
                <td className="py-3 text-right font-semibold text-gray-900">
                  ${order.total.toFixed(2)}
                </td>

                {/* Date */}
                <td className="py-3 text-right text-xs text-gray-400">
                  {formatDate(order.at)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}