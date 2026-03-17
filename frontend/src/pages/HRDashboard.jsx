import React from "react";

function HRDashboard() {

    return (

        <div className="flex min-h-screen bg-[#0b0f19] text-slate-200">

            {/* Sidebar */}

            <aside className="w-64 border-r border-slate-800 flex flex-col">

                <div className="p-8 flex items-center gap-3">

                    <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center">
                        <span className="material-symbols-outlined text-white">
                            query_stats
                        </span>
                    </div>

                    <h1 className="font-bold text-xl text-white">
                        Digital Twin
                    </h1>

                </div>


                <nav className="flex-1 px-4 space-y-2">

                    <button className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:bg-white/5 rounded-lg">
                        <span className="material-symbols-outlined">dashboard</span>
                        Dashboard
                    </button>

                    <button className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:bg-white/5 rounded-lg">
                        <span className="material-symbols-outlined">payments</span>
                        Finance
                    </button>

                    <button className="flex items-center gap-3 px-4 py-3 text-primary bg-primary/10 rounded-lg">
                        <span className="material-symbols-outlined">group</span>
                        HR
                    </button>

                    <button className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:bg-white/5 rounded-lg">
                        <span className="material-symbols-outlined">folder</span>
                        Projects
                    </button>

                    <button className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:bg-white/5 rounded-lg">
                        <span className="material-symbols-outlined">psychology</span>
                        AI Analysis
                    </button>

                </nav>

            </aside>


            {/* Main Area */}

            <main className="flex-1 p-10">

                {/* Header */}

                <div className="flex justify-between items-center mb-10">

                    <div>
                        <h1 className="text-3xl font-bold text-white">
                            HR Overview
                        </h1>

                        <p className="text-slate-500 text-sm">
                            Organization workforce and sentiment analytics
                        </p>
                    </div>


                    <div className="flex items-center gap-4">

                        <div className="relative">

                            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
                                search
                            </span>

                            <input
                                className="bg-slate-900 border border-slate-800 rounded-lg pl-10 pr-4 py-2 text-sm text-slate-300"
                                placeholder="Search insights..."
                            />

                        </div>

                        <button>
                            <span className="material-symbols-outlined">
                                notifications
                            </span>
                        </button>

                    </div>

                </div>


                {/* KPI Cards */}

                <div className="grid grid-cols-3 gap-8 mb-10">

                    <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">

                        <p className="text-xs text-slate-400">
                            Total Employees
                        </p>

                        <h2 className="text-4xl font-bold mt-2">
                            284
                        </h2>

                        <p className="text-primary text-sm">
                            +2% vs last month
                        </p>

                    </div>


                    <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">

                        <p className="text-xs text-slate-400">
                            Attrition Rate
                        </p>

                        <h2 className="text-4xl font-bold mt-2">
                            1.6%
                        </h2>

                        <p className="text-orange-400 text-sm">
                            -0.4% improvement
                        </p>

                    </div>


                    <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">

                        <p className="text-xs text-slate-400">
                            Avg Satisfaction
                        </p>

                        <h2 className="text-4xl font-bold mt-2">
                            7.6 / 10
                        </h2>

                        <p className="text-slate-500 text-sm">
                            Stable since Q3
                        </p>

                    </div>

                </div>


                {/* Department Table */}

                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">

                    <div className="p-6 border-b border-slate-800">

                        <h3 className="text-xl font-bold">
                            Department Summary
                        </h3>

                    </div>

                    <table className="w-full text-sm">

                        <thead className="text-slate-500">

                            <tr>
                                <th className="p-4 text-left">Department</th>
                                <th className="p-4 text-center">Headcount</th>
                                <th className="p-4 text-center">Attrition</th>
                                <th className="p-4 text-center">Satisfaction</th>
                            </tr>

                        </thead>

                        <tbody>

                            <tr className="border-t border-slate-800">
                                <td className="p-4 font-semibold">Engineering</td>
                                <td className="p-4 text-center">112</td>
                                <td className="p-4 text-center text-orange-400">2.4%</td>
                                <td className="p-4 text-center">7.2</td>
                            </tr>

                            <tr className="border-t border-slate-800">
                                <td className="p-4 font-semibold">Sales</td>
                                <td className="p-4 text-center">64</td>
                                <td className="p-4 text-center text-green-400">1.1%</td>
                                <td className="p-4 text-center">7.8</td>
                            </tr>

                            <tr className="border-t border-slate-800">
                                <td className="p-4 font-semibold">Product</td>
                                <td className="p-4 text-center">42</td>
                                <td className="p-4 text-center text-green-400">0.8%</td>
                                <td className="p-4 text-center">8.1</td>
                            </tr>

                        </tbody>

                    </table>

                </div>

            </main>

        </div>

    )

}

export default HRDashboard;