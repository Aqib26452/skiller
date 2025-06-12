// app/admin/page.tsx

import Dashboard from "@/components/dashboard/dashboardFirst";

export default function Page({ children }: { children: React.ReactNode }) {
  return (
    <main className="px-5 py-4">
      <Dashboard />
    </main>
  );
}
