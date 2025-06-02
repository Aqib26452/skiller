"use client";

import { useState, ReactNode } from "react";
import Sidebar from "@/components/dashboardLayout/sidebar";
import Navbar from "@/components/dashboardLayout/navbar";
import { FiMenu, FiX } from "react-icons/fi"; // React Icons

type DashboardLayoutProps = {
  children: ReactNode;
};

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  return (
    <div className="flex min-h-screen relative bg-[#030729]">
      {/* Sidebar - small screens */}
      <div
        className={`fixed top-0 left-0 z-50 h-full w-[245px]  shadow-md transform transition-transform duration-300 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:hidden`}
      >
        <Sidebar />
      </div>

      {/* Sidebar - large screens */}
      <div className="hidden lg:block w-[245px] shadow-md">
        <Sidebar />
      </div>

      {/* Overlay when sidebar is open on mobile */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 z-40 lg:hidden"
          onClick={toggleSidebar}
        ></div>
      )}

      {/* Main content */}
      <div className="flex flex-col flex-1 min-h-screen w-full">
        {/* Navbar with hamburger icon */}
        <div className="relative z-40">
          <Navbar />
          <button
            className="absolute top-10 right-4 text-gray-700 lg:hidden"
            onClick={toggleSidebar}
          >
            {isSidebarOpen ? (
              <FiX size={24} className="text-white mt-10" />
            ) : (
              <FiMenu size={24} className="text-white mt-10" />
            )}
          </button>
        </div>

        {/* Page content */}
        <main className="flex-1 overflow-auto w-full px-5 py-4 ">
          {children}
        </main>
      </div>
    </div>
  );
}
