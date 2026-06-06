"use client";

import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";
import StockHeader from "@/components/StockHeader";
import StockChart from "@/components/StockChart";
import StockMetrics from "@/components/StockMetrics";
import Watchlist from "@/components/Watchlist";
import OrderPanel from "@/components/OrderPanel";
import { useStockStore } from "@/store/useStockStore";
import { useEffect } from "react";
import { fetchQuote, fetchIntraday } from "@/lib/api";

export default function Dashboard() {
  const { selectedTicker, setQuote, setChartData } = useStockStore();

  // Load stock data whenever the selected ticker changes
  useEffect(() => {
    async function loadData() {
      const [quote, chart] = await Promise.all([
        fetchQuote(selectedTicker),
        fetchIntraday(selectedTicker),
      ]);
      if (quote) setQuote(quote);
      if (chart) setChartData(chart);
    }
    loadData();
  }, [selectedTicker, setQuote, setChartData]);

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Left sidebar */}
      <Sidebar />

      {/* Main content area */}
      <div className="flex flex-col flex-1 overflow-hidden">
        <TopBar />
        <main className="flex flex-1 overflow-hidden">
          {/* Stock detail area */}
          <div className="flex flex-col flex-1 overflow-y-auto p-5 gap-4">
            <StockHeader />
            <StockChart />
            <StockMetrics />
          </div>

          {/* Right panel */}
          <div className="w-60 flex flex-col border-l border-gray-100 overflow-y-auto">
            <Watchlist />
            <OrderPanel />
          </div>
        </main>
      </div>
    </div>
  );
}
