import { useNavigate } from "react-router-dom";

function EmployeeDashboard() {

    const navigate = useNavigate();

    return (

        <div className="relative flex min-h-screen w-full flex-col technical-grid bg-background-dark text-slate-100">

            {/* Top Navigation */}

            <header className="flex items-center justify-between border-b border-white/10 bg-background-dark/80 backdrop-blur-md px-8 py-3 sticky top-0 z-50">

                <div className="flex items-center gap-6">

                    <div className="flex items-center gap-3 text-primary">

                        <span className="material-symbols-outlined text-3xl">deployed_code</span>

                        <h2 className="text-lg font-bold tracking-tight">
                            Digital Twin – Employee Dashboard
                        </h2>

                    </div>

                    <div className="hidden md:flex items-center bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 ml-4">

                        <span className="material-symbols-outlined text-slate-400 text-sm">
                            search
                        </span>

                        <input
                            className="bg-transparent border-none focus:ring-0 text-sm text-slate-300 placeholder:text-slate-500 w-64"
                            placeholder="Search insights..."
                        />

                    </div>

                </div>

                <div className="flex items-center gap-4">

                    <button className="relative p-2 rounded-lg bg-white/5 hover:bg-white/10">

                        <span className="material-symbols-outlined">notifications</span>

                        <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full"></span>

                    </button>

                    <div className="flex items-center gap-3">

                        <div className="text-right hidden sm:block">

                            <p className="text-xs font-semibold">Alex Rivera</p>

                            <p className="text-[10px] text-slate-400">Senior Developer</p>

                        </div>

                        <div className="size-10 rounded-full border-2 border-primary/50 bg-primary"></div>

                    </div>

                </div>

            </header>


            <div className="flex flex-1">

                {/* Sidebar */}

                <aside className="w-64 border-r border-white/10 bg-background-dark/50 hidden lg:flex flex-col p-4 gap-2">

                    <nav className="flex flex-col gap-1">

                        {/* Dashboard */}

                        <button
                            onClick={() => navigate("/employee-dashboard")}
                            className="flex items-center gap-3 px-4 py-3 rounded-xl bg-primary/10 text-primary border border-primary/20"
                        >

                            <span className="material-symbols-outlined">dashboard</span>
                            Dashboard

                        </button>


                        {/* My Projects */}

                        <button
                            onClick={() => navigate("/employee-projects")}
                            className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:bg-white/5 rounded-xl"
                        >

                            <span className="material-symbols-outlined">account_tree</span>
                            My Projects

                        </button>


                        {/* My Tasks */}

                        <button
                            onClick={() => navigate("/employee-tasks")}
                            className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:bg-white/5 rounded-xl"
                        >

                            <span className="material-symbols-outlined">task_alt</span>
                            My Tasks

                        </button>


                        {/* My Progress */}

                        <button
                            onClick={() => navigate("/employee-progress")}
                            className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:bg-white/5 rounded-xl"
                        >

                            <span className="material-symbols-outlined">monitoring</span>
                            My Progress

                        </button>


                        {/* AI Suggestions */}

                        <button
                            onClick={() => navigate("/ai-analysis")}
                            className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:bg-white/5 rounded-xl"
                        >

                            <span className="material-symbols-outlined">psychology</span>
                            AI Suggestions

                        </button>

                    </nav>

                </aside>


                {/* Main Content */}

                <main className="flex-1 p-8 overflow-y-auto">

                    {/* KPI Section */}

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">


                        {/* Projects Card */}

                        <div className="glass-card rounded-xl p-6">

                            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">

                                <span className="material-symbols-outlined text-primary">
                                    account_tree
                                </span>

                                My Projects

                            </h3>

                            <p className="text-sm text-slate-300">
                                Digital Twin v2.0
                            </p>

                            <div className="w-full h-2 bg-white/5 rounded-full mt-2">

                                <div
                                    className="bg-primary h-full rounded-full"
                                    style={{ width: "75%" }}
                                />

                            </div>

                        </div>


                        {/* Tasks Card */}

                        <div className="glass-card rounded-xl p-6">

                            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">

                                <span className="material-symbols-outlined text-primary">
                                    checklist
                                </span>

                                Daily Roadmap

                            </h3>

                            <p className="text-sm">Refactor Auth Middleware</p>

                            <p className="text-sm text-slate-400">Client Sync Meeting</p>

                            <p className="text-sm line-through text-slate-500">
                                Draft PR for v2.1
                            </p>

                        </div>


                        {/* Personal Growth */}

                        <div className="glass-card rounded-xl p-6 text-center">

                            <h3 className="text-lg font-bold mb-4">
                                Personal Growth
                            </h3>

                            <div className="text-3xl font-bold text-primary">
                                52%
                            </div>

                        </div>

                    </div>

                </main>

            </div>

        </div>

    )
}

export default EmployeeDashboard;