import React from "react";

function FinanceDashboard() {
  return (
    <div className="flex min-h-screen bg-background-dark text-slate-100 font-display">

      {/* Sidebar */}

      <aside className="w-64 border-r border-border-dark bg-background-dark flex flex-col">

        <div className="p-6 flex items-center gap-3">

          <div className="w-8 h-8 rounded bg-primary flex items-center justify-center">
            <span className="material-symbols-outlined text-white">
              analytics
            </span>
          </div>

          <div>
            <h1 className="text-sm font-bold">Digital Twin</h1>
            <p className="text-[10px] text-slate-500 uppercase">
              Enterprise
            </p>
          </div>

        </div>

        <nav className="flex-1 px-4 space-y-2">

          <button className="flex items-center gap-3 px-3 py-2 text-slate-400 hover:text-white hover:bg-surface-dark rounded-lg">
            <span className="material-symbols-outlined">dashboard</span>
            Dashboard
          </button>

          <button className="flex items-center gap-3 px-3 py-2 text-white bg-primary/20 border border-primary/20 rounded-lg">
            <span className="material-symbols-outlined text-primary">
              payments
            </span>
            Finance
          </button>

          <button className="flex items-center gap-3 px-3 py-2 text-slate-400 hover:text-white hover:bg-surface-dark rounded-lg">
            <span className="material-symbols-outlined">group</span>
            HR
          </button>

          <button className="flex items-center gap-3 px-3 py-2 text-slate-400 hover:text-white hover:bg-surface-dark rounded-lg">
            <span className="material-symbols-outlined">folder_copy</span>
            Projects
          </button>

          <button className="flex items-center gap-3 px-3 py-2 text-slate-400 hover:text-white hover:bg-surface-dark rounded-lg">
            <span className="material-symbols-outlined">memory</span>
            AI Analysis
          </button>

        </nav>

      </aside>

      {/* Main Content */}

      <main className="flex-1">

        {/* Top Navbar */}

        <header className="h-16 border-b border-border-dark bg-background-dark px-8 flex items-center justify-between">

          <h2 className="text-sm font-bold">
            Digital Twin Dashboard
          </h2>

          <div className="flex items-center gap-6">

            <div className="relative">

              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
                search
              </span>

              <input
                className="bg-surface-dark rounded-lg pl-10 pr-4 py-1.5 text-sm w-64 text-slate-200"
                placeholder="Search analytics..."
              />

            </div>

            <button>
              <span className="material-symbols-outlined">
                notifications
              </span>
            </button>

          </div>

        </header>


        {/* Page Body */}

        <div className="p-8">

          <h1 className="text-3xl font-bold mb-2">
            Finance Overview
          </h1>

          <p className="text-slate-500 mb-8">
            Real-time financial metrics
          </p>


          {/* KPI Cards */}

          <div className="grid grid-cols-3 gap-6">

            <div className="bg-surface-dark p-6 rounded-xl border border-border-dark">

              <p className="text-xs text-slate-500 mb-2">
                Revenue MTD
              </p>

              <h2 className="text-3xl font-bold">
                $1.9M
              </h2>

              <p className="text-primary text-sm">
                +12.5%
              </p>

            </div>


            <div className="bg-surface-dark p-6 rounded-xl border border-border-dark">

              <p className="text-xs text-slate-500 mb-2">
                Expenses MTD
              </p>

              <h2 className="text-3xl font-bold">
                $1.38M
              </h2>

              <p className="text-slate-400 text-sm">
                -2.1%
              </p>

            </div>


            <div className="bg-surface-dark p-6 rounded-xl border border-border-dark">

              <p className="text-xs text-slate-500 mb-2">
                Profit MTD
              </p>

              <h2 className="text-3xl font-bold">
                $586K
              </h2>

              <p className="text-primary text-sm">
                +8.4%
              </p>

            </div>

          </div>

        </div>

      </main>

    </div>
  );
}

export default FinanceDashboard;