/* eslint-disable react-refresh/only-export-components */
import { createContext, useMemo, useState } from "react";

export const LayoutContext = createContext(null);

export const LayoutProvider = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showDashboardMenu, setShowDashboardMenu] = useState(true);
  const [showPagesMenu, setShowPagesMenu] = useState(false);
  const [showAuthMenu, setShowAuthMenu] = useState(false);

  const value = useMemo(
    () => ({
      sidebarOpen,
      setSidebarOpen,
      toggleSidebar: () => setSidebarOpen((previous) => !previous),
      showDashboardMenu,
      setShowDashboardMenu,
      showPagesMenu,
      setShowPagesMenu,
      showAuthMenu,
      setShowAuthMenu,
    }),
    [sidebarOpen, showDashboardMenu, showPagesMenu, showAuthMenu],
  );

  return (
    <LayoutContext.Provider value={value}>{children}</LayoutContext.Provider>
  );
};
