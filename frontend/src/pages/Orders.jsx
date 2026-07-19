import { useEffect, useState } from "react";
import { Plus, Search, Filter, RefreshCw } from "lucide-react";
import { useNavigate } from "react-router-dom";
import OrderTable from "../componets/orders/OrderTable";
import Pagination from "../componets/orders/Pagination";
import LoadingSpinner from "../componets/comman/LoadingSpinner";
import CustomSelect from "../componets/comman/CustomSelect";
import { getOrders } from "../api/order.api";

const orderStatusOptions = [
  { value: "", label: "All Status" },
  { value: "Pending", label: "Pending" },
  { value: "Processing", label: "Processing" },
  { value: "Shipped", label: "Shipped" },
  { value: "Delivered", label: "Delivered" },
];

const paymentStatusOptions = [
  { value: "", label: "All Payments" },
  { value: "Paid", label: "Paid" },
  { value: "Pending", label: "Pending" },
  { value: "Failed", label: "Failed" },
];

export default function Orders() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
  });

  const [filters, setFilters] = useState({
    customerName: "",
    orderStatus: "",
    paymentStatus: "",
  });

  const [appliedFilters, setAppliedFilters] = useState({
    customerName: "",
    orderStatus: "",
    paymentStatus: "",
  });

  const fetchOrders = async (page = 1, currentFilters = appliedFilters) => {
    try {
      setLoading(true);
      setError("");

      const params = {
        page,
        limit: 10,
        ...(currentFilters.customerName && {
          customerName: currentFilters.customerName,
        }),
        ...(currentFilters.orderStatus && {
          orderStatus: currentFilters.orderStatus,
        }),
        ...(currentFilters.paymentStatus && {
          paymentStatus: currentFilters.paymentStatus,
        }),
      };

      const { data } = await getOrders(params);
      setOrders(data.data.orders || []);
      setPagination({
        currentPage: data.data.pagination.currentPage,
        totalPages: data.data.pagination.totalPages || 1,
      });
    } catch (err) {
      setError(err.message || "Failed to fetch orders");
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders(1);
  }, []);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => {
      const newFilters = { ...prev, [name]: value };
      if (name === "orderStatus" || name === "paymentStatus") {
        setAppliedFilters(newFilters);
        fetchOrders(1, newFilters);
      }
      return newFilters;
    });
  };

  const applyFilters = () => {
    setAppliedFilters(filters);
    fetchOrders(1, filters);
  };

  const handlePageChange = (page) => {
    fetchOrders(page, appliedFilters);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header Panel */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shadow-sm">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Orders</h1>
          <p className="text-gray-500 mt-1.5 text-sm sm:text-base">Manage, filter, and track all customer orders</p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => fetchOrders(pagination.currentPage, appliedFilters)}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 hover:text-gray-900 text-gray-700 font-semibold shadow-sm transition-all duration-300 cursor-pointer active:scale-98"
          >
            <RefreshCw size={16} className="text-gray-500" />
            Refresh List
          </button>

          <button
            onClick={() => navigate("/orders/create")}
            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-3 rounded-xl shadow-md shadow-blue-100 transition-all duration-300 cursor-pointer active:scale-98"
          >
            <Plus size={18} />
            Create Order
          </button>
        </div>
      </div>

      {/* Filters Panel */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:shadow-md transition-shadow duration-300">
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              name="customerName"
              value={filters.customerName}
              onChange={handleFilterChange}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  applyFilters();
                }
              }}
              placeholder="Search customer..."
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 text-sm"
            />
          </div>

          <CustomSelect
            name="orderStatus"
            value={filters.orderStatus}
            options={orderStatusOptions}
            onChange={handleFilterChange}
            label="All Status"
          />

          <CustomSelect
            name="paymentStatus"
            value={filters.paymentStatus}
            options={paymentStatusOptions}
            onChange={handleFilterChange}
            label="All Payments"
          />

          <button
            onClick={applyFilters}
            className="group flex items-center justify-center gap-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold transition-all duration-300 py-3 shadow-md shadow-slate-200 hover:shadow-lg cursor-pointer active:scale-98"
          >
            <Filter size={18} className="transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12" />
            Apply Filters
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <LoadingSpinner message="Loading orders..." />
      ) : (
        <>
          <OrderTable orders={orders} />
          {pagination.totalPages > 1 && (
            <Pagination
              currentPage={pagination.currentPage}
              totalPages={pagination.totalPages}
              onPageChange={handlePageChange}
            />
          )}
        </>
      )}
    </div>
  );
}
