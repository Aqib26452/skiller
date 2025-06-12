import Navbar from "@/components/dashboardLayout/navbar";

export default function CmsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* Regular navbar for non-admin */}

      <main className="px-5 py-4">{children}</main>
    </>
  );
}
