import { useState } from "react";

import {
  LayoutDashboard,
  ClipboardCheck,
  BookOpen,
  DollarSign,
  User,
  LogOut,
  Menu,
} from "lucide-react";

function StudentSidebar() {

  const [expanded, setExpanded] =
    useState(false);

  const menuItems = [
    {
      name: "Dashboard",
      icon: <LayoutDashboard size={22} />,
      path: "/student-dashboard",
    },
    {
      name: "Attendance",
      icon: <ClipboardCheck size={22} />,
      path: "/student-attendance",
    },
    {
      name: "Marks",
      icon: <BookOpen size={22} />,
      path: "/student-marks",
    },
    {
      name: "Fees",
      icon: <DollarSign size={22} />,
      path: "/student-fees",
    },
    {
      name: "Profile",
      icon: <User size={22} />,
      path: "/student-profile",
    },
  ];

  return (

    <div
      className={`min-h-screen bg-[#081028] border-r border-white/10 flex flex-col transition-all duration-300 ${
        expanded
          ? "w-72"
          : "w-28"
      }`}
    >

      {/* Top */}
      <div className="p-6">

        <button
          onClick={() =>
            setExpanded(!expanded)
          }
          className="bg-white/10 hover:bg-white/20 p-4 rounded-2xl transition"
        >

          <Menu size={28} />

        </button>

      </div>

      {/* Menu Items */}
      <div className="flex-1 flex flex-col gap-5 px-4">

        {menuItems.map((item, index) => (

          <button
            key={index}
            onClick={() =>
              window.location.href =
                item.path
            }
            className={`flex items-center gap-4 p-4 rounded-2xl transition ${
              window.location.pathname ===
              item.path
                ? "bg-gradient-to-r from-violet-600 to-purple-500 shadow-[0_0_25px_rgba(139,92,246,0.6)]"
                : "hover:bg-white/10"
            }`}
          >

            {item.icon}

            {expanded && (

              <span className="text-lg font-medium">

                {item.name}

              </span>

            )}

          </button>

        ))}

      </div>

      {/* Logout */}
      <div className="p-4">

        <button className="flex items-center gap-4 text-red-500 hover:bg-red-500/10 p-4 rounded-2xl w-full transition">

          <LogOut size={24} />

          {expanded && (
            <span className="text-lg">
              Logout
            </span>
          )}

        </button>

      </div>

    </div>

  );
}

export default StudentSidebar;