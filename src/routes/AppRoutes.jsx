import { Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "../components/AppLayout";
import { defaultRoute, flatRoutes } from "./routeConfig.jsx";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route index element={<Navigate replace to={defaultRoute} />} />
        {flatRoutes.map((route) => (
          <Route key={route.path} path={route.path} element={route.element} />
        ))}
      </Route>
      <Route path="*" element={<Navigate replace to={defaultRoute} />} />
    </Routes>
  );
};

export default AppRoutes;
