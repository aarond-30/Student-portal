import { useState } from "react";

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

function Layout({
  children,
  title,
  subtitle,
}) {

  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (

    <div className="min-h-screen flex">

      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      {/* Mobile Sidebar */}
      {sidebarOpen && (

        <div className="fixed inset-0 z-50 flex">

          {/* Overlay */}
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setSidebarOpen(false)}
          ></div>

          {/* Sidebar */}
          <div className="relative z-50">
            <Sidebar />
          </div>

        </div>

      )}

      {/* Main Content */}
      <div className="flex-1 p-6">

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

export default Layout;