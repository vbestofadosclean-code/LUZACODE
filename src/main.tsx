import { DashboardPage } from "./features/dashboard/dashboard-page";
import { mountReactIsland } from "./react/mount-island";
import "./features/dashboard/dashboard.css";

function startReactDashboard(): void {
  const container = document.getElementById("dashboardReactIsland");
  if (!container) return;

  mountReactIsland(container, <DashboardPage />);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", startReactDashboard, { once: true });
} else {
  startReactDashboard();
}
