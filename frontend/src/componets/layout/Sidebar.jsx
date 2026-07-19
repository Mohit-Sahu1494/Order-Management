import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  PlusSquare,
  ClipboardList,
  X,
} from "lucide-react";

const menus = [
  {
    name: "Dashboard",
    path: "/",
    icon: LayoutDashboard,
    end: true,
  },
  {
    name: "Orders",
    path: "/orders",
    icon: Package,
    end: true,
  },
  {
    name: "Create Order",
    path: "/orders/create",
    icon: PlusSquare,
  },
  {
    name: "Scheduler Logs",
    path: "/scheduler-logs",
    icon: ClipboardList,
  },
];

export default function Sidebar({ isOpen, onClose }) {
  return (
    <aside
      className={`fixed inset-y-0 left-0 z-50 md:relative md:translate-x-0 w-64 h-screen bg-white border-r border-gray-200 text-gray-800 flex flex-col shrink-0 transition-transform duration-300 ease-in-out ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <div className="h-16 flex items-center justify-between px-6 border-b border-gray-200">
        <div className="flex items-center">
          <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-lg shadow-md shadow-blue-100">
            O
          </div>

          <div className="ml-3">
            <h2 className="font-semibold text-gray-900">Order Manager</h2>
            <p className="text-xs text-gray-500">Admin Panel</p>
          </div>
        </div>

        {/* Mobile Close Button */}
        <button
          onClick={onClose}
          className="p-1 rounded-xl text-gray-400 hover:text-gray-600 hover:bg-gray-50 md:hidden transition active:scale-95 cursor-pointer border border-transparent hover:border-gray-200/60"
        >
          <X size={18} />
        </button>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-1">
        {menus.map((menu) => {
          const Icon = menu.icon;

          return (
            <NavLink
              key={menu.path}
              to={menu.path}
              end={menu.end}
              onClick={onClose} // Auto close drawer on navigation selection on mobile
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive
                    ? "bg-blue-50 text-blue-600 font-semibold"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }`
              }
            >
              <Icon size={20} className="transition-transform duration-200 group-hover:scale-110" />
              <span>{menu.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="border-t border-gray-200 p-4 text-center text-xs text-gray-400">
        Order Management System
      </div>
    </aside>
  );
}
