import Analysit from "../screens/Analysit";
import Blank from "../screens/Blank";
import CalendarPage from "../screens/CalendarPage";
import Chat from "../screens/Chat";
import Clients from "../screens/Clients";
import Crypto from "../screens/Crypto";
import ECommerce from "../screens/ECommerce";
import Invoice from "../screens/Invoice";
import Order from "../screens/Order";
import Page404 from "../screens/Page404";
import Page500 from "../screens/Page500";
import Pricing from "../screens/Pricing";
import Profile from "../screens/Profile";
import Project from "../screens/Project";
import ResetYourPassword from "../screens/ResetYourPassword";
import Setting from "../screens/Setting";
import Signin from "../screens/Signin";
import Signup from "../screens/Signup";
import Task from "../screens/Task";

export const routeSections = [
  {
    type: "group",
    label: "Dashboards",
    icon: "ri-dashboard-line",
    stateKey: "dashboard",
    items: [
      {
        label: "Analysit",
        path: "/dashboards/analysit",
        element: <Analysit />,
      },
      {
        label: "E-commerce",
        path: "/dashboards/e-commerce",
        badge: "Pro",
        element: <ECommerce />,
      },
      {
        label: "Crypto",
        path: "/dashboards/crypto",
        badge: "Pro",
        element: <Crypto />,
      },
    ],
  },
  {
    type: "group",
    label: "Pages",
    icon: "ri-pages-line",
    stateKey: "pages",
    items: [
      {
        label: "Setting",
        path: "/pages/setting",
        element: <Setting />,
      },
      {
        label: "Project",
        path: "/pages/project",
        badge: "Pro",
        element: <Project />,
      },
      {
        label: "Clients",
        path: "/pages/clients",
        badge: "Pro",
        element: <Clients />,
      },
      {
        label: "Order",
        path: "/pages/order",
        badge: "Pro",
        element: <Order />,
      },
      {
        label: "Pricing",
        path: "/pages/pricing",
        badge: "Pro",
        element: <Pricing />,
      },
      {
        label: "Chat",
        path: "/pages/chat",
        badge: "Pro",
        element: <Chat />,
      },
      {
        label: "Blank",
        path: "/pages/blank",
        badge: "Pro",
        element: <Blank />,
      },
    ],
  },
  {
    type: "link",
    label: "Profile",
    path: "/profile",
    icon: "ri-user-line",
    element: <Profile />,
  },
  {
    type: "link",
    label: "Invoice",
    path: "/invoice",
    icon: "ri-bank-card-line",
    element: <Invoice />,
  },
  {
    type: "link",
    label: "Task",
    path: "/task",
    icon: "ri-list-check",
    badge: "Pro",
    element: <Task />,
  },
  {
    type: "link",
    label: "Calendar Page",
    path: "/calendar-page",
    icon: "ri-calendar-line",
    badge: "Pro",
    element: <CalendarPage />,
  },
  {
    type: "group",
    label: "Auth",
    icon: "ri-shield-user-line",
    stateKey: "auth",
    items: [
      {
        label: "Signin",
        path: "/auth/signin",
        element: <Signin />,
      },
      {
        label: "Signup",
        path: "/auth/signup",
        element: <Signup />,
      },
      {
        label: "Reset Your Password",
        path: "/auth/reset-your-password",
        badge: "Pro",
        element: <ResetYourPassword />,
      },
      {
        label: "404 Page",
        path: "/auth/404-page",
        badge: "Pro",
        element: <Page404 />,
      },
      {
        label: "500 Page",
        path: "/auth/500-page",
        badge: "Pro",
        element: <Page500 />,
      },
    ],
  },
];

export const flatRoutes = routeSections.flatMap((section) =>
  section.type === "group" ? section.items : [section],
);

export const defaultRoute = flatRoutes[0].path;
