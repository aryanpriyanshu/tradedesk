"use client";

import { useState } from "react";
import { useStockStore } from "@/store/useStockStore";

export default function OrderPanel() {
  const [side, setSide]         = useState("buy");   // "buy" | "sell"
  const [orderType, setType]    = useState("market"); // "market" | "limit"
  const [qty, setQty]           = useState(1);
  const [message, setMessage]   = useState(null);

  const { selectedTicker, quote, cash, placeOrder } = useStockStore();
  const price    = quote?.price ?? 0;
  const total    = (qty * price).toFixed(2);

  function handlePlace() {
    const result = placeOrder({
      ticker: selectedTicker,
      side,
      qty: Number(qty),
      price,
    });

    if (result.ok) {
      setMessage({ type: "success", text: `Order placed! ${side.toUpperCase()} ${qty} ${selectedTicker}` });
    } else {
      setMessage({ type: "error", text: result.error });
    }
    setTimeout(() => setMessage(null), 3000);
  }

  return (
    <div className="p-4 flex flex-col gap-3 flex-1">
      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
        Place Order — {selectedTicker}
      </p>

      {/* Order type: market / limit */}
      <div>
        <p className="text-xs text-gray-400 mb-1">Order type</p>
        <div className="flex border border-gray-200 rounded-lg overflow-hidden text-xs">
          {["market", "limit"].map((t) => (
            <button
              key={t}
              onClick={() => setType(t)}
              className={`flex-1 py-1.5 capitalize transition-colors ${
                orderType === t
                  ? "bg-brand-500 text-white font-medium"
                  : "text-gray-500 hover:bg-gray-50"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Buy / Sell toggle */}
      <div>
        <p className="text-xs text-gray-400 mb-1">Side</p>
        <div className="flex border border-gray-200 rounded-lg overflow-hidden text-xs">
          <button
            onClick={() => setSide("buy")}
            className={`flex-1 py-1.5 transition-colors ${
              side === "buy" ? "bg-brand-500 text-white font-medium" : "text-gray-500 hover:bg-gray-50"
            }`}
          >
            Buy
          </button>
          <button
            onClick={() => setSide("sell")}
            className={`flex-1 py-1.5 transition-colors ${
              side === "sell" ? "bg-red-500 text-white font-medium" : "text-gray-500 hover:bg-gray-50"
            }`}
          >
            Sell
          </button>
        </div>
      </div>

      {/* Quantity */}
      <div>
        <p className="text-xs text-gray-400 mb-1">Shares</p>
        <input
          type="number"
          min={1}
          value={qty}
          onChange={(e) => setQty(Math.max(1, parseInt(e.target.value) || 1))}
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm
                     text-gray-800 outline-none focus:border-brand-500"
        />
      </div>

      {/* Summary */}
      <div className="text-xs text-gray-500 flex flex-col gap-1">
        <div className="flex justify-between">
          <span>Price per share</span>
          <span className="text-gray-800 font-medium">${price.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span>Estimated total</span>
          <span className="text-gray-800 font-medium">${total}</span>
        </div>
        <div className="flex justify-between">
          <span>Available cash</span>
          <span className="text-up font-medium">${cash.toFixed(2)}</span>
        </div>
      </div>

      {/* Feedback message */}
      {message && (
        <p className={`text-xs rounded-md px-3 py-2 ${
          message.type === "success" ? "bg-up-bg text-up" : "bg-down-bg text-down"
        }`}>
          {message.text}
        </p>
      )}

      {/* Place order button */}
      <button
        onClick={handlePlace}
        className={`w-full py-2 text-sm font-medium rounded-lg text-white transition-colors ${
          side === "buy" ? "bg-brand-500 hover:bg-brand-700" : "bg-red-500 hover:bg-red-700"
        }`}
      >
        Place {side === "buy" ? "Buy" : "Sell"} Order
      </button>
    </div>
  );
}
