"use client";

import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";
import OrdersStats from "@/components/OrdersStats";
import OrdersTable from "@/components/OrdersTable";

export default function OrdersPage() {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex flex-col flex-1 overflow-hidden">
        <TopBar />
        <main className="flex-1 overflow-y-auto p-5 flex flex-col gap-5">
          <div>
            <h1 className="text-lg font-semibold text-gray-900">Orders History</h1>
            <p className="text-xs text-gray-400 mt-0.5">All your past buy &amp; sell orders</p>
          </div>
          <OrdersStats />
          <OrdersTable />
        </main>
      </div>
    </div>
  );
}