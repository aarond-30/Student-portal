import {
  Bell,
  Search,
  Menu,
} from "lucide-react";

function Navbar({
  title,
  subtitle,
  setSidebarOpen,
}) {

  return (

    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">

      {/* Left Side */}
      <div className="flex items-center gap-4">

        {/* Mobile Menu */}
        <button
          onClick={() => setSidebarOpen(true)}
          className="lg:hidden bg-white/5 border border-white/10 p-3 rounded-xl"
        >
          <Menu size={22} />
        </button>

        <div>

          <h1 className="text-3xl font-bold">
            {title}
          </h1>

          <p className="text-slate-400 mt-1">
            {subtitle}
          </p>

        </div>

      </div>

      {/* Right Side */}
      <div className="flex items-center gap-4">

        {/* Search */}
        <div className="flex items-center bg-white/5 border border-white/10 rounded-xl px-4 py-3">

          <Search
            size={18}
            className="text-slate-400"
          />

          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none ml-3"
          />

        </div>

        {/* Notification */}
        <button className="bg-white/5 border border-white/10 p-3 rounded-xl hover:bg-white/10 transition">

          <Bell size={20} />

        </button>

      </div>

    </div>

  );
}

export default Navbar;