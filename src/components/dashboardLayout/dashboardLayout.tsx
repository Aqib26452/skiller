"use client";

import { useState, ReactNode } from "react";
import Sidebar from "@/components/dashboardLayout/sidebar";
import Navbar from "@/components/dashboardLayout/navbar";
import AdminNavbar from "@/components/dashboardLayout/adminNavbar";
import { FiMenu } from "react-icons/fi";

type DashboardLayoutProps = {
  children: ReactNode;
  showAdminNavbar?: boolean; // <- toggle navbar type
};

export default function DashboardLayout({
  children,
  showAdminNavbar = false, // <- default to false
}: DashboardLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  return (
    <div className="flex min-h-screen relative bg-[#030729]">
      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 left-0 z-50 h-full w-[245px] transform transition-transform duration-300 lg:hidden ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <Sidebar isSidebarOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
      </div>

      {/* Hamburger Button */}
      {!isSidebarOpen && (
        <button
          onClick={toggleSidebar}
          className="fixed top-16 left-4 z-40 text-white lg:hidden"
        >
          <FiMenu size={24} />
        </button>
      )}

      {/* Desktop Sidebar */}
      <div className="hidden lg:block w-[245px]">
        <Sidebar isSidebarOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
      </div>

      {/* Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-opacity-40 z-40 lg:hidden"
          onClick={toggleSidebar}
        ></div>
      )}

      {/* Main Content Area */}
      <div className="flex flex-col flex-1 min-h-screen w-full">
        <div className="relative z-30">
          {showAdminNavbar ? <AdminNavbar /> : <Navbar />}
        </div>

        <main className="flex-1 overflow-auto w-full px-5 py-4">
          {children}
        </main>
      </div>
    </div>
  );
}
