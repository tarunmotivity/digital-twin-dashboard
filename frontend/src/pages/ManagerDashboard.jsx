import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const chartData = [
  { month: "Jan", revenue: 400 },
  { month: "Feb", revenue: 600 },
  { month: "Mar", revenue: 800 },
  { month: "Apr", revenue: 650 },
  { month: "May", revenue: 900 },
];

function ManagerDashboard() {

  return (
    <div className="flex min-h-screen bg-[#050c18] text-white">

      {/* Sidebar */}
      <aside className="w-64 bg-[#081121] border-r border-slate-800 p-6 flex flex-col">

        <h2 className="text-emerald-400 font-bold text-lg mb-8">
          TwinEngine
        </h2>

        <nav className="space-y-2 flex-1">

          <div className="flex items-center gap-3 bg-emerald-900/30 text-emerald-400 p-3 rounded-lg">
            <span className="material-symbols-outlined">dashboard</span>
            Dashboard
          </div>

          <div className="flex items-center gap-3 text-slate-400 p-3 rounded-lg hover:bg-slate-800 cursor-pointer">
            <span className="material-symbols-outlined">payments</span>
            Finance
          </div>

          <div className="flex items-center gap-3 text-slate-400 p-3 rounded-lg hover:bg-slate-800 cursor-pointer">
            <span className="material-symbols-outlined">groups</span>
            HR
          </div>

          <div className="flex items-center gap-3 text-slate-400 p-3 rounded-lg hover:bg-slate-800 cursor-pointer">
            <span className="material-symbols-outlined">folder</span>
            Projects
          </div>

          <div className="flex items-center gap-3 text-slate-400 p-3 rounded-lg hover:bg-slate-800 cursor-pointer">
            <span className="material-symbols-outlined">psychology</span>
            AI Analysis
          </div>

        </nav>

        <div className="flex items-center gap-2 text-slate-500 mt-4">
          <span className="material-symbols-outlined">settings</span>
          Settings
        </div>

      </aside>


      {/* Main Content */}
      <main className="flex-1 p-10">

        {/* Top Navbar */}
        <div className="flex justify-between items-center mb-10">

          <div>
            <h1 className="text-2xl font-semibold">
              Digital Twin Dashboard
            </h1>

            <span className="text-xs bg-emerald-500/20 text-emerald-400 px-2 py-1 rounded ml-2">
              ENTERPRISE
            </span>
          </div>

          <div className="flex items-center gap-6">

            <span className="text-emerald-400 text-sm">
              ● Operational
            </span>

            <div className="w-9 h-9 rounded-full bg-emerald-400 flex items-center justify-center text-black font-bold">
              JD
            </div>

          </div>

        </div>


        {/* Executive Overview */}
        <h2 className="text-2xl font-semibold mb-1">
          Executive Overview
        </h2>

        <p className="text-slate-400 mb-6">
          Monday • 09:41 AM
        </p>


        {/* KPI Cards */}
        <div className="grid grid-cols-3 gap-6 mb-10">

          <div className="bg-slate-900 border border-slate-700 p-6 rounded-xl">
            <div className="flex items-center gap-2 text-slate-400 text-sm">
              <span className="material-symbols-outlined text-sm">
                payments
              </span>
              Finance Overview
            </div>

            <h2 className="text-3xl font-bold mt-2">
              $2.4M
            </h2>

            <p className="text-green-400 text-sm">
              ↑ 12% vs last quarter
            </p>
          </div>


          <div className="bg-slate-900 border border-slate-700 p-6 rounded-xl">
            <div className="flex items-center gap-2 text-slate-400 text-sm">
              <span className="material-symbols-outlined text-sm">
                groups
              </span>
              HR Overview
            </div>

            <h2 className="text-3xl font-bold mt-2">
              1,240
            </h2>

            <p className="text-green-400 text-sm">
              +24 new hires
            </p>
          </div>


          <div className="bg-slate-900 border border-slate-700 p-6 rounded-xl">
            <div className="flex items-center gap-2 text-slate-400 text-sm">
              <span className="material-symbols-outlined text-sm">
                task
              </span>
              Projects Overview
            </div>

            <h2 className="text-3xl font-bold mt-2">
              78%
            </h2>

            <p className="text-green-400 text-sm">
              Avg completion
            </p>
          </div>

        </div>


        {/* Bottom Section */}
        <div className="grid grid-cols-3 gap-6">

          {/* Chart */}
          <div className="col-span-2 bg-slate-900 border border-slate-700 p-6 rounded-xl">

            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">
                monitoring
              </span>
              Performance Twin Analysis
            </h3>

            <div className="h-60">

              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>

                  <XAxis dataKey="month" stroke="#94a3b8"/>
                  <YAxis stroke="#94a3b8"/>

                  <Tooltip />

                  <Bar
                    dataKey="revenue"
                    fill="#10b981"
                    radius={[6,6,0,0]}
                  />

                </BarChart>
              </ResponsiveContainer>

            </div>

          </div>


          {/* Alerts */}
          <div className="bg-slate-900 border border-slate-700 p-6 rounded-xl">

            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-red-400">
                warning
              </span>
              System Alerts
            </h3>

            <div className="space-y-3">

              <div className="bg-red-900/40 p-3 rounded text-sm">
                Critical: Simulation Node 4C Offline
              </div>

              <div className="bg-green-900/40 p-3 rounded text-sm">
                HR Sync Completed
              </div>

              <div className="bg-blue-900/40 p-3 rounded text-sm">
                Project Beta Milestone Reached
              </div>

            </div>

          </div>

        </div>

      </main>

    </div>
  );
}

export default ManagerDashboard;