// app/admin/layout.tsx
import DashboardLayout from "@/components/dashboardLayout/dashboardLayout";
import { ReactNode } from "react";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <DashboardLayout showAdminNavbar={true}>{children}</DashboardLayout>;
}
