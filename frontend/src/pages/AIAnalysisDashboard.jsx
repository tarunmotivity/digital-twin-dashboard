import React from "react";

function AIAnalysisDashboard() {

    return (

        <div className="flex min-h-screen bg-[#0a0f18] text-slate-100">

            {/* Sidebar */}

            <aside className="w-64 border-r border-slate-800 flex flex-col">

                <div className="p-6 flex items-center gap-3">

                    <div className="bg-primary w-10 h-10 rounded-lg flex items-center justify-center">
                        <span className="material-symbols-outlined text-white">
                            query_stats
                        </span>
                    </div>

                    <div>
                        <h1 className="font-bold">Digital Twin</h1>
                        <p className="text-xs text-slate-500">Enterprise OS</p>
                    </div>

                </div>


                <nav className="flex-1 px-4 space-y-2">

                    <button className="flex items-center gap-3 px-3 py-2 text-slate-400 hover:bg-slate-800 rounded-lg">
                        <span className="material-symbols-outlined">dashboard</span>
                        Dashboard
                    </button>

                    <button className="flex items-center gap-3 px-3 py-2 text-primary bg-primary/10 rounded-lg">
                        <span className="material-symbols-outlined">
                            psychology
                        </span>
                        AI Analysis
                    </button>

                    <button className="flex items-center gap-3 px-3 py-2 text-slate-400 hover:bg-slate-800 rounded-lg">
                        <span className="material-symbols-outlined">settings</span>
                        Settings
                    </button>

                </nav>

            </aside>


            {/* Main Content */}

            <main className="flex-1 p-10">

                {/* Header */}

                <div className="flex justify-between items-center mb-8">

                    <div>
                        <h1 className="text-3xl font-bold">
                            AI Analysis
                        </h1>

                        <p className="text-slate-400 text-sm">
                            Enterprise insights generated from Finance, HR and Project data
                        </p>

                    </div>

                    <button className="flex items-center gap-2 px-5 py-3 bg-primary text-black rounded-lg font-semibold">

                        <span className="material-symbols-outlined">
                            bolt
                        </span>

                        Run AI Analysis

                    </button>

                </div>


                {/* AI Insight Banner */}

                <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 mb-8 flex gap-6">

                    <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">

                        <span className="material-symbols-outlined text-primary text-3xl">
                            auto_awesome
                        </span>

                    </div>

                    <p className="text-slate-300">

                        Current analysis indicates <span className="text-primary font-semibold">
                            3.2% MoM sales growth
                        </span> with moderate <span className="text-yellow-400 font-semibold">
                            engineering attrition risk
                        </span>. Project <span className="underline text-primary">
                            PRJ-1003
                        </span> shows potential delivery delays.

                    </p>

                </div>


                {/* Risk Cards */}

                <div className="grid grid-cols-3 gap-6 mb-8">

                    {/* Finance */}

                    <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">

                        <p className="text-xs text-slate-500 uppercase">
                            Finance Risk
                        </p>

                        <h2 className="text-2xl font-bold mt-2">
                            Low
                        </h2>

                        <div className="w-full bg-slate-800 h-2 rounded mt-3">
                            <div className="bg-primary h-full w-[12%] rounded"></div>
                        </div>

                        <p className="text-sm mt-2">
                            12 / 100
                        </p>

                    </div>


                    {/* HR */}

                    <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">

                        <p className="text-xs text-slate-500 uppercase">
                            HR Attrition Risk
                        </p>

                        <h2 className="text-2xl font-bold mt-2 text-yellow-400">
                            Medium
                        </h2>

                        <div className="w-full bg-slate-800 h-2 rounded mt-3">
                            <div className="bg-yellow-400 h-full w-[45%] rounded"></div>
                        </div>

                        <p className="text-sm mt-2">
                            45 / 100
                        </p>

                    </div>


                    {/* Portfolio */}

                    <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">

                        <p className="text-xs text-slate-500 uppercase">
                            Portfolio Risk
                        </p>

                        <h2 className="text-2xl font-bold mt-2 text-yellow-400">
                            Medium
                        </h2>

                        <div className="w-full bg-slate-800 h-2 rounded mt-3">
                            <div className="bg-yellow-400 h-full w-[38%] rounded"></div>
                        </div>

                        <p className="text-sm mt-2">
                            38 / 100
                        </p>

                    </div>

                </div>


                {/* Forecast Section */}

                <div className="grid grid-cols-3 gap-8">

                    {/* Chart */}

                    <div className="col-span-2 bg-slate-900 border border-slate-800 p-8 rounded-xl">

                        <h3 className="text-lg font-bold mb-6">
                            6-Month Revenue Forecast
                        </h3>

                        <div className="h-48 flex items-end gap-6">

                            <div className="bg-primary w-6 h-32 rounded"></div>
                            <div className="bg-primary w-6 h-28 rounded"></div>
                            <div className="bg-primary w-6 h-36 rounded"></div>
                            <div className="bg-primary w-6 h-40 rounded"></div>
                            <div className="bg-primary w-6 h-34 rounded"></div>
                            <div className="bg-primary w-6 h-44 rounded"></div>

                        </div>

                    </div>


                    {/* Anomalies */}

                    <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">

                        <h3 className="text-lg font-bold mb-4">
                            Anomaly Detection
                        </h3>

                        <ul className="space-y-4 text-sm">

                            <li className="text-red-400">
                                Revenue spike detected in December
                            </li>

                            <li className="text-yellow-400">
                                Unexpected attrition cluster in Marketing
                            </li>

                        </ul>

                    </div>

                </div>


                {/* AI Recommendations */}

                <div className="mt-10 bg-slate-900 border border-slate-800 rounded-xl">

                    <div className="p-6 border-b border-slate-800">

                        <h3 className="text-xl font-bold">
                            AI Recommended Actions
                        </h3>

                    </div>


                    <div className="divide-y divide-slate-800">

                        <div className="p-6 flex justify-between">

                            <div>
                                <h4 className="font-semibold">
                                    Escalate vendor discussions for PRJ-1003
                                </h4>

                                <p className="text-sm text-slate-400">
                                    Resource constraints delaying milestones
                                </p>

                            </div>

                            <button className="bg-slate-800 px-4 py-2 rounded">
                                Execute
                            </button>

                        </div>


                        <div className="p-6 flex justify-between">

                            <div>
                                <h4 className="font-semibold">
                                    Open 2 senior engineering roles
                                </h4>

                                <p className="text-sm text-slate-400">
                                    Mitigate engineering attrition risk
                                </p>

                            </div>

                            <button className="bg-slate-800 px-4 py-2 rounded">
                                Approve
                            </button>

                        </div>


                        <div className="p-6 flex justify-between">

                            <div>
                                <h4 className="font-semibold">
                                    Reallocate 5% budget to demand generation
                                </h4>

                                <p className="text-sm text-slate-400">
                                    Optimizing Q4 sales momentum
                                </p>

                            </div>

                            <button className="bg-slate-800 px-4 py-2 rounded">
                                Review
                            </button>

                        </div>

                    </div>

                </div>

            </main>

        </div>

    )

}

export default AIAnalysisDashboard;