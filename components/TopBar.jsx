"use client";

import { useState } from "react";
import { useStockStore } from "@/store/useStockStore";

const POPULAR = ["AAPL", "MSFT", "TSLA", "NVDA", "AMZN", "GOOGL", "META"];

export default function TopBar() {
  const [query, setQuery] = useState("");
  const [open, setOpen]   = useState(false);
  const setTicker = useStockStore((s) => s.setSelectedTicker);

  const filtered = POPULAR.filter((t) =>
    t.toLowerCase().includes(query.toLowerCase())
  );

  function pick(ticker) {
    setTicker(ticker);
    setQuery("");
    setOpen(false);
  }

  return (
    <header className="flex items-center justify-between px-5 py-3 border-b border-gray-100 bg-white">
      {/* Search */}
      <div className="relative">
        <div className="flex items-center gap-2 bg-gray-50 border border-gray-200
                        rounded-lg px-3 py-2 w-56">
          <span className="text-gray-400 text-sm">🔍</span>
          <input
            className="bg-transparent text-sm text-gray-800 outline-none w-full placeholder:text-gray-400"
            placeholder="Search ticker…"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
            onFocus={() => setOpen(true)}
            onBlur={() => setTimeout(() => setOpen(false), 150)}
          />
        </div>

        {/* Dropdown */}
        {open && filtered.length > 0 && (
          <ul className="absolute top-full mt-1 left-0 w-56 bg-white border border-gray-200
                         rounded-lg shadow-md z-50 overflow-hidden">
            {filtered.map((t) => (
              <li
                key={t}
                className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 cursor-pointer"
                onMouseDown={() => pick(t)}
              >
                {t}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Right side */}
      <div className="flex items-center gap-3">
        <span className="text-xs text-gray-500">
          <span className="inline-block w-2 h-2 rounded-full bg-green-500 mr-1" />
          Market Open
        </span>
        <span className="text-xs text-gray-400">
          {new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
        </span>
      </div>
    </header>
  );
}
