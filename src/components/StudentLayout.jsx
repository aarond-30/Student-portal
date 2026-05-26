import { useState } from "react";

import Navbar from "./Navbar";

import StudentSidebar from "./StudentSidebar";

function StudentLayout({
  children,
  title,
  subtitle,
}) {

  const [sidebarOpen, setSidebarOpen] =
    useState(false);

  return (

    <div className="min-h-screen bg-[#0f172a] text-white flex overflow-hidden">

      {/* Desktop Sidebar */}
      <div className="hidden lg:block">

        <StudentSidebar />

      </div>

      {/* Mobile Sidebar */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-all duration-300 ${
          sidebarOpen
            ? "visible opacity-100"
            : "invisible opacity-0"
        }`}
      >

        {/* Overlay */}
        <div
          className="absolute inset-0 bg-black/50"
          onClick={() =>
            setSidebarOpen(false)
          }
        ></div>

        {/* Sidebar */}
        <div className="relative z-50 h-full">

          <StudentSidebar />

        </div>

      </div>

      {/* Main Content */}
      <div className="flex-1 p-4 md:p-6 overflow-y-auto">

        <Navbar
          title={title}
          subtitle={subtitle}
          setSidebarOpen={setSidebarOpen}
        />

        {children}

      </div>

    </div>

  );
}

export default StudentLayout;