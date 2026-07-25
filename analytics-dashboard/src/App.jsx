import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import KpiCard from "./components/KpiCard";
import RevenueLineChart from "./components/RevenueLineChart";
import OrdersBarChart from "./components/OrdersBarChart";
import CategoryPieChart from "./components/CategoryPieChart";
import TransactionsTable from "./components/TransactionsTable";
import { kpiData } from "./data/mockData";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen min-h-[100dvh] w-full flex flex-col md:flex-row bg-gray-50 text-gray-900 overflow-x-hidden">
      <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />

      <div className="flex-1 min-w-0 flex flex-col w-full">
        <Topbar onMenuToggle={() => setSidebarOpen(true)} />

        <main className="w-full max-w-[100vw] overflow-x-hidden flex-1">
          <div className="mx-auto w-full max-w-7xl px-3 sm:px-5 md:px-6 lg:px-8 py-3 sm:py-4 md:py-5 lg:pt-5 lg:pb-8 space-y-3 sm:space-y-4 md:space-y-5 lg:space-y-6">
            {/* KPI cards row — single column until 420px, then 2, then 4 on lg */}
            <div className="grid grid-cols-1 gap-2.5 xs:grid-cols-2 xs:gap-3 md:gap-4 lg:grid-cols-4">
              {kpiData.map((kpi) => (
                <KpiCard key={kpi.id} {...kpi} />
              ))}
            </div>

            {/* Charts row */}
            <div className="grid grid-cols-1 gap-3 sm:gap-4 md:gap-5 lg:grid-cols-2 lg:gap-6">
              <RevenueLineChart />
              <OrdersBarChart />
            </div>

            {/* Pie + table row */}
            <div className="grid grid-cols-1 gap-3 sm:gap-4 md:gap-5 lg:grid-cols-3 lg:gap-6">
              <div className="lg:col-span-1 min-w-0">
                <CategoryPieChart />
              </div>
              <div className="lg:col-span-2 min-w-0">
                <TransactionsTable />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
