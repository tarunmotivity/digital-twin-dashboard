import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/ManagerDashboard";
import ManagerDashboard from "./pages/ManagerDashboard";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import FinanceDashboard from "./pages/FinanceDashboard";
import HRDashboard from "./pages/HRDashboard";
import ProjectsDashboard from "./pages/ProjectsDashboard";
import AIAnalysisDashboard from "./pages/AIAnalysisDashboard";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/manager-dashboard" element={<ManagerDashboard />} />
      <Route path="/employee-dashboard" element={<EmployeeDashboard />} />
      <Route path="/finance-dashboard" element={<FinanceDashboard />} />
      <Route path="/hr-dashboard" element={<HRDashboard />} />
      <Route path="/project-dashboard" element={<ProjectsDashboard />} />
      <Route path="/AI-Analysis" element={<AIAnalysisDashboard />} />
    </Routes>
    // <ManagerDashboard/>
  )
}

export default App;