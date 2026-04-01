import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { LayoutProvider } from "./context/LayoutProvider.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <LayoutProvider>
      <App />
    </LayoutProvider>
  </BrowserRouter>,
);
