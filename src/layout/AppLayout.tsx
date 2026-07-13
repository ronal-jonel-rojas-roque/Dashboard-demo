import Sidebar from "../components/sidebar/Sidebar";
import { Outlet } from "react-router-dom";

export default function AppLayout() {
  return (
    <div className="h-screen flex bg-background text-foreground overflow-hidden">

      <Sidebar />

      <main className="flex-1 overflow-y-auto min-h-0">
        <Outlet />
      </main>

    </div>
  );
}