import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useLayout } from "../hooks/useLayout";
import { routeSections } from "../routes/routeConfig.jsx";

const Badge = ({ text }) =>
  text ? (
    <span className="rounded bg-blue-600 px-2 py-1 text-[10px] font-semibold uppercase text-white">
      {text}
    </span>
  ) : null;

const Side = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const {
    sidebarOpen,
    showDashboardMenu,
    setShowDashboardMenu,
    showPagesMenu,
    setShowPagesMenu,
    showAuthMenu,
    setShowAuthMenu,
  } = useLayout();

  useEffect(() => {
    if (pathname.startsWith("/dashboards")) {
      setShowDashboardMenu(true);
    }

    if (pathname.startsWith("/pages")) {
      setShowPagesMenu(true);
    }

    if (pathname.startsWith("/auth")) {
      setShowAuthMenu(true);
    }
  }, [
    pathname,
    setShowAuthMenu,
    setShowDashboardMenu,
    setShowPagesMenu,
  ]);

  const menuState = {
    dashboard: [showDashboardMenu, setShowDashboardMenu],
    pages: [showPagesMenu, setShowPagesMenu],
    auth: [showAuthMenu, setShowAuthMenu],
  };

  return (
    <aside
      className={`min-h-screen overflow-hidden bg-[#232e3c] text-white transition-all duration-300 ${
        sidebarOpen ? "w-[250px] p-3" : "w-0 p-0"
      }`}
    >
      <div className="flex min-h-screen flex-col gap-5">
      <div className="relative">
        <h1 className="relative inline-block text-xl font-bold">
          AdminKit
          <span className="absolute -right-10 top-0 rounded bg-blue-500 px-1 py-0.5 text-[10px] font-semibold uppercase text-white">
            Pro
          </span>
        </h1>
      </div>

      <div className="flex gap-2">
        <img
          className="w-[40px] rounded-full"
          src="https://demo.adminkit.io/img/avatars/avatar.jpg"
          alt="Profile avatar"
        />
        <div className="text-xs">
          <h1>Name</h1>
          <h1>Designation</h1>
        </div>
      </div>

      <div>
        <h1 className="text-sm font-thin text-gray-400">Pages</h1>

        {routeSections.map((section) => {
          if (section.type === "group") {
            const [open, setOpen] = menuState[section.stateKey];

            return (
              <div key={section.label} className="mt-2 flex flex-col">
                <button
                  type="button"
                  onClick={() => setOpen((previous) => !previous)}
                  className="flex items-center justify-between rounded px-2 py-2 text-left text-gray-200 transition hover:bg-[#2d3a4d]"
                >
                  <span className="flex items-center gap-3 text-sm font-thin">
                    <i className={section.icon}></i>
                    <span>{section.label}</span>
                  </span>
                  <i
                    className={`text-xl ${
                      open
                        ? "ri-arrow-drop-up-line"
                        : "ri-arrow-drop-down-line"
                    }`}
                  ></i>
                </button>

                {open ? (
                  <div className="mt-2 flex flex-col gap-1 text-sm text-gray-300">
                    {section.items.map((item) => (
                      <button
                        key={item.path}
                        type="button"
                        onClick={() => navigate(item.path)}
                        className={`flex w-full items-center justify-between rounded px-2 py-2 text-left transition ${
                          pathname === item.path
                            ? "bg-[#32445f] text-white"
                            : "text-gray-200 hover:bg-[#2d3a4d]"
                        }`}
                      >
                        <span className="flex items-center gap-4">
                          <span className="text-lg text-gray-400">&rarr;</span>
                          <span>{item.label}</span>
                        </span>
                        <Badge text={item.badge} />
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>
            );
          }

          return (
            <button
              key={section.path}
              type="button"
              onClick={() => navigate(section.path)}
              className={`mt-3 flex w-full items-center justify-between rounded px-2 py-2 text-sm font-thin transition ${
                pathname === section.path
                  ? "bg-[#32445f] text-white"
                  : "text-gray-200 hover:bg-[#2d3a4d]"
              }`}
            >
              <span className="flex items-center gap-2">
                <i className={section.icon}></i>
                <span>{section.label}</span>
              </span>
              <Badge text={section.badge} />
            </button>
          );
        })}
      </div>

      <div>
        <h1 className="text-xs font-thin text-gray-400">Components</h1>
      </div>
      </div>
    </aside>
  );
};

export default Side;
