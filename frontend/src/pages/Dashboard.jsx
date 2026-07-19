import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Package,
  Clock3,
  Truck,
  CheckCircle2,
  RefreshCw,
  ArrowRight,
} from "lucide-react";
import { getDashboardStats } from "../api/order.api";
import StatusBadge from "../componets/comman/StatusBadge";
import LoadingSpinner from "../componets/comman/LoadingSpinner";

const statConfig = [
  {
    key: "totalOrders",
    title: "Total Orders",
    color: "bg-blue-50",
    text: "text-blue-600",
    icon: Package,
    accent: "border-l-4 border-l-blue-500",
  },
  {
    key: "pending",
    title: "Pending",
    color: "bg-amber-50",
    text: "text-amber-600",
    icon: Clock3,
    accent: "border-l-4 border-l-amber-500",
  },
  {
    key: "shipped",
    title: "Shipped",
    color: "bg-purple-50",
    text: "text-purple-600",
    icon: Truck,
    accent: "border-l-4 border-l-purple-500",
  },
  {
    key: "delivered",
    title: "Delivered",
    color: "bg-green-50",
    text: "text-green-600",
    icon: CheckCircle2,
    accent: "border-l-4 border-l-green-500",
  },
];

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const fetchDashboard = async (isRefresh = false) => {
    try {
      if (isRefresh) setRefreshing(true);
      else setLoading(true);

      setError("");
      const { data } = await getDashboardStats();
      setStats(data.data.stats);
      setRecentOrders(data.data.recentOrders || []);
    } catch (err) {
      setError(err.message || "Failed to load dashboard");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  if (loading) {
    return <LoadingSpinner message="Loading dashboard..." />;
  }

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header Panel */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shadow-sm">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Dashboard Overview</h1>
          <p className="text-gray-500 mt-1.5 text-sm sm:text-base">
            Welcome back, Admin 👋 Here's the live status of your order management system.
          </p>
        </div>

        <button
          onClick={() => fetchDashboard(true)}
          disabled={refreshing}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 hover:text-gray-900 font-medium text-gray-700 shadow-sm transition-all duration-300 disabled:opacity-60 cursor-pointer active:scale-98"
        >
          <RefreshCw size={16} className={`text-gray-500 ${refreshing ? "animate-spin-slow" : ""}`} />
          Refresh Stats
        </button>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-red-700 shadow-sm animate-shake">
          {error}
        </div>
      )}

      {/* Grid Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {statConfig.map((item) => {
          const Icon = item.icon;
          const value = stats?.[item.key] ?? 0;

          return (
            <div
              key={item.key}
              className={`bg-white rounded-2xl shadow-sm border border-gray-200/80 p-6 ${item.accent} hover:-translate-y-1 hover:shadow-md transition-all duration-300 ease-out`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 font-medium text-xs tracking-wider uppercase">{item.title}</p>
                  <h2 className="text-4xl font-extrabold mt-3 text-gray-900 tracking-tight">
                    {value}
                  </h2>
                </div>

                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 hover:rotate-6 ${item.color}`}
                >
                  <Icon size={26} className={item.text} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Orders Section */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden transition-all duration-300 hover:shadow-md">
        <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              Recent Orders
            </h2>
            <p className="text-xs text-gray-400 mt-0.5">
              Latest 5 incoming orders in your store
            </p>
          </div>

          <Link
            to="/orders"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 hover:gap-2 transition-all duration-200"
          >
            View all orders
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="overflow-x-auto">
          {recentOrders.length === 0 ? (
            <p className="p-8 text-gray-400 text-center text-sm">
              No orders yet. Create your first order to get started.
            </p>
          ) : (
            <table className="min-w-full divide-y divide-gray-100">
              <thead className="bg-gray-50/50 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">
                <tr>
                  <th className="px-6 py-4">Order ID</th>
                  <th className="px-6 py-4">Customer</th>
                  <th className="px-6 py-4">Product</th>
                  <th className="px-6 py-4">Amount</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm">
                {recentOrders.map((order) => (
                  <tr
                    key={order._id}
                    className="hover:bg-blue-50/10 transition-colors duration-250"
                  >
                    <td className="px-6 py-4.5 font-semibold text-blue-600">
                      <Link to={`/orders/${order.orderId}`} className="hover:underline">
                        {order.orderId}
                      </Link>
                    </td>
                    <td className="px-6 py-4.5 text-gray-700 font-medium">{order.customerName}</td>
                    <td className="px-6 py-4.5 text-gray-500">{order.productName}</td>
                    <td className="px-6 py-4.5 text-gray-900 font-semibold">₹{order.amount}</td>
                    <td className="px-6 py-4.5">
                      <StatusBadge status={order.orderStatus} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
