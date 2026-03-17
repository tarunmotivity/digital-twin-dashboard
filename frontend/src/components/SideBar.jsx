import { useNavigate } from "react-router-dom";

function Sidebar() {

  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  return (

    <aside className="w-64 bg-[#081121] border-r border-slate-800 p-6 flex flex-col">

      <h2 className="text-emerald-400 font-bold text-lg mb-8">
        TwinEngine
      </h2>

      <nav className="space-y-2 flex-1">

        {role === "manager" && (
          <>
            <button onClick={() => navigate("/manager")}>Dashboard</button>
            <button onClick={() => navigate("/manager/finance")}>Finance</button>
            <button onClick={() => navigate("/manager/hr")}>HR</button>
            <button onClick={() => navigate("/manager/projects")}>Projects</button>
            <button onClick={() => navigate("/manager/ai")}>AI Analysis</button>
          </>
        )}

        {role === "employee" && (
          <>
            <button onClick={() => navigate("/employee")}>Dashboard</button>
            <button onClick={() => navigate("/employee/projects")}>My Projects</button>
            <button onClick={() => navigate("/employee/tasks")}>My Tasks</button>
            <button onClick={() => navigate("/employee/progress")}>My Progress</button>
          </>
        )}

      </nav>

      <button
        onClick={() => {
          localStorage.removeItem("role");
          navigate("/");
        }}
        className="bg-red-500 p-2 rounded"
      >
        Logout
      </button>

    </aside>
  );
}

export default Sidebar;