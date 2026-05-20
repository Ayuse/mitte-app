import type { Metadata } from "next";

import { DashboardSidebar } from "@/components/dashboard-sidebar";

export const metadata: Metadata = {
  title: "Mitte — Dashboard",
};

const HomePage = () => {
  return <DashboardSidebar />;
};

export default HomePage;
