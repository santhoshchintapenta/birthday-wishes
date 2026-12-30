import React from 'react';
import { createRoot } from "react-dom/client";
import App from "./App";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { reportUsageStats } from "./utils/telemetry";
import { PERSONAL } from "./config/personal";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
);

// Anonymous, opt-out aggregate stats (controlled via VITE_REPORT_SITE / VITE_REPORT_VISITORS)
if (PERSONAL.sendUsageStats) void reportUsageStats();
