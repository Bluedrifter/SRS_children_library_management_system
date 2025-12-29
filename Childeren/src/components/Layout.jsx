import { Outlet } from "react-router-dom";
import Topbar from "./Topbar.jsx";

export default function Layout() {
  return (
    <div className="min-h-screen bg-slate-100">
      <Topbar />
      <main className="max-w-7xl mx-auto p-6">
        <Outlet />
      </main>
    </div>
  );
}
