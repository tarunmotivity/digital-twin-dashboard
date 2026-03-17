import Sidebar from "../components/sideBar";
import { Outlet } from "react-router-dom";

function DashboardLayout() {

  return (

    <div className="flex min-h-screen bg-[#050c18] text-white">

      <Sidebar />

      <main className="flex-1 p-10">

        <Outlet />

      </main>

    </div>
  );
}

export default DashboardLayout;