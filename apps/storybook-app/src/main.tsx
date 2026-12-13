import "./demo/demo-globals.css";

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./demo/App.tsx";

const root = document.getElementById("root");
if (!root) throw new Error("Storybook root element is missing");

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
