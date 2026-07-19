import { Bell, Menu, UserCircle } from "lucide-react";

export default function Navbar({ onToggleSidebar }) {
  return (
    <header className="sticky top-0 z-50 flex h-16 items-center justify-between border-b border-gray-200 bg-white px-6">

      {/* Left */}
      <div className="flex items-center gap-4">

        <button
          onClick={onToggleSidebar}
          className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 md:hidden"
        >
          <Menu size={22} />
        </button>

        <div>
          <h1 className="text-xl font-semibold text-gray-900">
            Dashboard
          </h1>
          <p className="text-sm text-gray-500">
            Welcome back, Admin
          </p>
        </div>

      </div>

      {/* Right */}
      <div className="flex items-center gap-4">

        <button className="relative rounded-lg border border-gray-200 p-2 text-gray-600 transition hover:bg-gray-100">
          <Bell size={20} />

          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500"></span>
        </button>

        <div className="flex items-center gap-3 rounded-xl border border-gray-200 px-3 py-2">

          <UserCircle size={34} className="text-blue-600" />

          <div className="hidden sm:block">
            <h3 className="text-sm font-semibold text-gray-900">
              Admin
            </h3>

            <p className="text-xs text-gray-500">
              Administrator
            </p>
          </div>

        </div>

      </div>

    </header>
  );
}