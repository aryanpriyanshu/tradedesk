"use client";

import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";
import PortfolioSummary from "@/components/PortfolioSummary";
import HoldingsTable from "@/components/HoldingsTable";
import PortfolioChart from "@/components/PortfolioChart";

export default function PortfolioPage() {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex flex-col flex-1 overflow-hidden">
        <TopBar />
        <main className="flex-1 overflow-y-auto p-5 flex flex-col gap-5">
          <div>
            <h1 className="text-lg font-semibold text-gray-900">Portfolio</h1>
            <p className="text-xs text-gray-400 mt-0.5">Your paper trading holdings &amp; performance</p>
          </div>
          <PortfolioSummary />
          <PortfolioChart />
          <HoldingsTable />
        </main>
      </div>
    </div>
  );
}