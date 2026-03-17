import './login.css';
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [role, setRole] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (role === "manager") {
      navigate("/manager-dashboard");
    } else {
      navigate("/employee-dashboard");
    }
  };

  return (
    <div className="bg-[#05070a] text-slate-200 min-h-screen overflow-hidden">
      <main className="flex min-h-screen w-full">

        {/* LEFT SECTION */}
        <section className="hidden lg:flex lg:w-3/5 relative flex-col justify-center p-20 bg-gradient-to-br from-[#05070a] via-[#0a0f1a] to-[#05070a] overflow-hidden">
          <div className="absolute inset-0 data-grid-bg opacity-40" />

          <div className="relative z-10 space-y-8">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-emerald-500 flex items-center justify-center rounded-lg">
                <span className="text-black font-bold">DT</span>
              </div>

              <h1 className="text-4xl font-extrabold tracking-tighter text-white">
                DIGITAL <span className="text-emerald-500">TWIN</span>
              </h1>
            </div>

            <div className="max-w-md space-y-4">
              <h2 className="text-2xl font-light text-slate-300 leading-tight">
                Next-generation operational intelligence
              </h2>

              <p className="text-slate-500">
                Synchronize physical assets with real-time digital replicas
                and monitor industrial workflows.
              </p>
            </div>
          </div>
        </section>

        {/* RIGHT LOGIN SECTION */}
        <section className="w-full lg:w-2/5 flex flex-col justify-center items-center p-8 md:p-16 relative bg-[#05070a]">

          <div className="w-full max-w-md glass-card emerald-glow rounded-2xl p-8 md:p-10">

            <div className="mb-10">
              <h3 className="text-2xl font-semibold text-white mb-2">
                Platform Access
              </h3>
              <p className="text-sm text-slate-400">
                Please login using your credentials
              </p>
            </div>

            {/* FORM */}
            <form className="space-y-6" onSubmit={handleLogin}>

              {/* EMAIL */}
              <div>
                <label className="block text-xs text-slate-500 mb-2">
                  Corporate Email
                </label>

                <input
                  type="email"
                  required
                  placeholder="name@company.com"
                  className="w-full bg-[#0f172a] border border-slate-800 text-white text-sm rounded-lg px-4 py-2"
                />
              </div>

              {/* PASSWORD */}
              <div>
                <label className="block text-xs text-slate-500 mb-2">
                  Password
                </label>

                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  className="w-full bg-[#0f172a] border border-slate-800 text-white text-sm rounded-lg px-4 py-2"
                />
              </div>

              {/* ROLE */}

              <div>
                <label className="block text-xs text-slate-500 mb-2">
                  Access Role
                </label>

                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full bg-[#0f172a] border border-slate-800 text-white text-sm rounded-lg px-4 py-2"
                >
                  <option value="" disabled hidden>Select Role </option>
                  <option value="employee">Employee</option>
                  <option value="manager">Manager</option>
                </select>
              </div>

              {/* LOGIN BUTTON */}
              <button
                type="submit"
                className="w-full py-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold transition"
              >
                Sign into Dashboard
              </button>

            </form>
          </div>

          <footer className="mt-12 text-center">
            <p className="text-xs text-slate-600">
              © 2024 Digital Twin Analytics
            </p>
          </footer>

        </section>
      </main>
    </div>
  );
}

export default Login;