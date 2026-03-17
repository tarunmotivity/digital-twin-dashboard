import React from "react";

function ProjectsDashboard() {

    return (

        <div className="flex min-h-screen bg-[#0a0f18] text-slate-100 font-display">

            {/* Sidebar */}

            <aside className="w-64 border-r border-emerald-900/20 flex flex-col">

                <div className="p-6 flex items-center gap-3">

                    <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-black">
                        <span className="material-symbols-outlined">
                            dynamic_form
                        </span>
                    </div>

                    <div>
                        <h1 className="text-sm font-bold uppercase">
                            Digital Twin
                        </h1>
                        <p className="text-[10px] text-emerald-500/60">
                            ENTERPRISE OS
                        </p>
                    </div>

                </div>


                <nav className="flex-1 px-3 space-y-1">

                    <button className="flex items-center gap-3 px-3 py-2 text-slate-400 hover:bg-emerald-500/10 rounded-lg">
                        <span className="material-symbols-outlined">
                            dashboard
                        </span>
                        Dashboard
                    </button>

                    <button className="flex items-center gap-3 px-3 py-2 text-slate-400 hover:bg-emerald-500/10 rounded-lg">
                        <span className="material-symbols-outlined">
                            payments
                        </span>
                        Finance
                    </button>

                    <button className="flex items-center gap-3 px-3 py-2 text-slate-400 hover:bg-emerald-500/10 rounded-lg">
                        <span className="material-symbols-outlined">
                            groups
                        </span>
                        HR
                    </button>

                    <button className="flex items-center gap-3 px-3 py-2 bg-primary text-black rounded-lg">
                        <span className="material-symbols-outlined">
                            analytics
                        </span>
                        Projects
                    </button>

                    <button className="flex items-center gap-3 px-3 py-2 text-slate-400 hover:bg-emerald-500/10 rounded-lg">
                        <span className="material-symbols-outlined">
                            memory
                        </span>
                        AI Analysis
                    </button>

                </nav>

            </aside>


            {/* Main Content */}

            <main className="flex-1 p-10">

                {/* Header */}

                <div className="flex justify-between items-center mb-8">

                    <div>
                        <h1 className="text-3xl font-bold">
                            Projects Portfolio
                        </h1>

                        <p className="text-slate-400 text-sm">
                            Project progress and risk telemetry
                        </p>

                    </div>

                    <button className="flex items-center gap-2 px-4 py-2 bg-primary text-black rounded-lg">
                        <span className="material-symbols-outlined">
                            add
                        </span>
                        Create Project
                    </button>

                </div>


                {/* Project Table */}

                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">

                    <table className="w-full">

                        <thead className="bg-slate-900 text-slate-500 text-sm">

                            <tr>

                                <th className="p-4 text-left">Project</th>
                                <th className="p-4">Progress</th>
                                <th className="p-4">Deadline</th>
                                <th className="p-4">Risk</th>
                                <th className="p-4">Budget</th>
                                <th className="p-4">Status</th>

                            </tr>

                        </thead>


                        <tbody className="text-sm">

                            <tr className="border-t border-slate-800">

                                <td className="p-4 font-semibold">
                                    AI Reporting Suite
                                </td>

                                <td className="p-4">
                                    <div className="flex items-center gap-2">

                                        <div className="w-24 h-1.5 bg-slate-700 rounded">

                                            <div className="h-full bg-primary w-[85%] rounded"></div>

                                        </div>

                                        <span className="text-primary">85%</span>

                                    </div>
                                </td>

                                <td className="p-4 text-slate-400">
                                    Oct 24
                                </td>

                                <td className="p-4 text-green-400">
                                    Low
                                </td>

                                <td className="p-4 text-slate-400">
                                    $120k / $150k
                                </td>

                                <td className="p-4 text-primary">
                                    Active
                                </td>

                            </tr>


                            <tr className="border-t border-slate-800">

                                <td className="p-4 font-semibold">
                                    Cloud Infrastructure Sync
                                </td>

                                <td className="p-4">
                                    <div className="flex items-center gap-2">

                                        <div className="w-24 h-1.5 bg-slate-700 rounded">

                                            <div className="h-full bg-primary w-[45%] rounded"></div>

                                        </div>

                                        <span className="text-primary">45%</span>

                                    </div>
                                </td>

                                <td className="p-4 text-slate-400">
                                    Nov 12
                                </td>

                                <td className="p-4 text-yellow-400">
                                    Medium
                                </td>

                                <td className="p-4 text-slate-400">
                                    $340k / $400k
                                </td>

                                <td className="p-4 text-yellow-400">
                                    In Progress
                                </td>

                            </tr>


                            <tr className="border-t border-slate-800">

                                <td className="p-4 font-semibold">
                                    Data Pipeline v2
                                </td>

                                <td className="p-4">
                                    <div className="flex items-center gap-2">

                                        <div className="w-24 h-1.5 bg-slate-700 rounded">

                                            <div className="h-full bg-primary w-[92%] rounded"></div>

                                        </div>

                                        <span className="text-primary">92%</span>

                                    </div>
                                </td>

                                <td className="p-4 text-slate-400">
                                    Sep 30
                                </td>

                                <td className="p-4 text-green-400">
                                    Low
                                </td>

                                <td className="p-4 text-slate-400">
                                    $85k / $90k
                                </td>

                                <td className="p-4 text-green-400">
                                    Validation
                                </td>

                            </tr>

                        </tbody>

                    </table>

                </div>

            </main>

        </div>

    )

}

export default ProjectsDashboard;