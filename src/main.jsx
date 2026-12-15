import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { applyTheme } from "./utils/applyTheme.js";
import { siteConfig } from "./config/siteConfig.js";
import "./styles/index.css";

applyTheme();
document.title = siteConfig.title;

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
