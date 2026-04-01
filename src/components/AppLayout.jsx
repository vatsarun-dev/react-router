import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Side from "./Side";

const AppLayout = () => {
  return (
    <div className="flex min-h-screen bg-[#f5f6fa]">
      <Side />
      <div className="flex min-w-0 flex-1 flex-col transition-all duration-300">
        <Navbar />
        <main className="flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
