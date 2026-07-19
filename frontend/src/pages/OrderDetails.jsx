import { useEffect, useState } from "react";
import { ArrowLeft, Pencil, User, Phone, PackageOpen, IndianRupee, Calendar, CreditCard, ShieldCheck } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { getOrderById } from "../api/order.api";
import StatusBadge from "../componets/comman/StatusBadge";
import LoadingSpinner from "../componets/comman/LoadingSpinner";

export default function OrderDetails() {
  const { id: orderId } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [order, setOrder] = useState(null);
  const [history, setHistory] = useState([]);

  const fetchOrder = async () => {
    try {
      setError("");
      const { data } = await getOrderById(orderId);

      setOrder(data.data.order);
      setHistory(data.data.statusHistory || []);
    } catch (err) {
      setError(err.message || "Failed to load order");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrder();
  }, [orderId]);

  if (loading) {
    return <LoadingSpinner message="Loading order details..." />;
  }

  if (error || !order) {
    return (
      <div className="text-center py-20">
        <p className="text-red-600 mb-4">{error || "Order Not Found"}</p>
        <button
          onClick={() => navigate("/orders")}
          className="px-5 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 shadow-sm transition active:scale-95 cursor-pointer"
        >
          Back to Orders
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Header back/edit actions */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 hover:text-gray-900 text-gray-700 font-semibold shadow-sm transition-all duration-200 cursor-pointer active:scale-95"
        >
          <ArrowLeft size={16} />
          Back to Orders
        </button>

        <button
          onClick={() => navigate(`/orders/edit/${order.orderId}`)}
          disabled={order.orderStatus === "Delivered"}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-md shadow-blue-100 transition-all duration-200 cursor-pointer active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-blue-600 disabled:shadow-none"
          title={order.orderStatus === "Delivered" ? "Delivered orders cannot be edited" : "Edit Order"}
        >
          <Pencil size={16} />
          Edit Order
        </button>
      </div>

      {/* Info Details Grid Card */}
      <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm p-6 sm:p-8 hover:shadow-md transition-all duration-300">
        <h2 className="text-xl font-extrabold text-gray-900 mb-6 pb-4 border-b border-gray-100">
          Order Information
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="rounded-xl bg-[#f8fafc]/60 border border-gray-100 p-5 hover:bg-white hover:shadow-sm hover:border-gray-200/50 transition-all duration-200 flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <ShieldCheck size={20} />
            </div>
            <div>
              <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Order ID</p>
              <h3 className="font-bold text-gray-950 mt-1 text-sm sm:text-base">{order.orderId}</h3>
            </div>
          </div>

          <div className="rounded-xl bg-[#f8fafc]/60 border border-gray-100 p-5 hover:bg-white hover:shadow-sm hover:border-gray-200/50 transition-all duration-200 flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
              <User size={20} />
            </div>
            <div>
              <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Customer Name</p>
              <h3 className="font-bold text-gray-950 mt-1 text-sm sm:text-base">{order.customerName}</h3>
            </div>
          </div>

          <div className="rounded-xl bg-[#f8fafc]/60 border border-gray-100 p-5 hover:bg-white hover:shadow-sm hover:border-gray-200/50 transition-all duration-200 flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-green-50 text-green-600 flex items-center justify-center shrink-0">
              <Phone size={20} />
            </div>
            <div>
              <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Phone Number</p>
              <h3 className="font-bold text-gray-950 mt-1 text-sm sm:text-base">{order.phoneNumber}</h3>
            </div>
          </div>

          <div className="rounded-xl bg-[#f8fafc]/60 border border-gray-100 p-5 hover:bg-white hover:shadow-sm hover:border-gray-200/50 transition-all duration-200 flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
              <PackageOpen size={20} />
            </div>
            <div>
              <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Product Name</p>
              <h3 className="font-bold text-gray-950 mt-1 text-sm sm:text-base">{order.productName}</h3>
            </div>
          </div>

          <div className="rounded-xl bg-[#f8fafc]/60 border border-gray-100 p-5 hover:bg-white hover:shadow-sm hover:border-gray-200/50 transition-all duration-200 flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <IndianRupee size={20} />
            </div>
            <div>
              <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Total Amount</p>
              <h3 className="font-bold text-gray-950 mt-1 text-sm sm:text-base">₹{order.amount}</h3>
            </div>
          </div>

          <div className="rounded-xl bg-[#f8fafc]/60 border border-gray-100 p-5 hover:bg-white hover:shadow-sm hover:border-gray-200/50 transition-all duration-200 flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
              <CreditCard size={20} />
            </div>
            <div>
              <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Payment Status</p>
              <div className="mt-1">
                <StatusBadge status={order.paymentStatus} />
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-[#f8fafc]/60 border border-gray-100 p-5 hover:bg-white hover:shadow-sm hover:border-gray-200/50 transition-all duration-200 flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center shrink-0">
              <PackageOpen size={20} />
            </div>
            <div>
              <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Order Status</p>
              <div className="mt-1">
                <StatusBadge status={order.orderStatus} />
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-[#f8fafc]/60 border border-gray-100 p-5 hover:bg-white hover:shadow-sm hover:border-gray-200/50 transition-all duration-200 flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center shrink-0">
              <Calendar size={20} />
            </div>
            <div>
              <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Created At</p>
              <h3 className="font-semibold text-gray-700 mt-1 text-xs">
                {new Date(order.createdAt).toLocaleString()}
              </h3>
            </div>
          </div>

          <div className="rounded-xl bg-[#f8fafc]/60 border border-gray-100 p-5 hover:bg-white hover:shadow-sm hover:border-gray-200/50 transition-all duration-200 flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
              <Calendar size={20} />
            </div>
            <div>
              <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Last Updated</p>
              <h3 className="font-semibold text-gray-700 mt-1 text-xs">
                {new Date(order.updatedAt).toLocaleString()}
              </h3>
            </div>
          </div>
        </div>
      </div>

      {/* Timeline Card */}
      <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm p-6 sm:p-8 hover:shadow-md transition-all duration-300">
        <h2 className="text-xl font-extrabold text-gray-900 mb-6 pb-4 border-b border-gray-100">
          Status History
        </h2>

        {history.length === 0 ? (
          <p className="text-gray-400 text-center py-8 text-sm font-medium">No status history records found.</p>
        ) : (
          <div className="relative border-l-2 border-gray-100 ml-4 pl-8 space-y-6">
            {history.map((item) => (
              <div key={item._id} className="relative">
                {/* Timeline node dot */}
                <div className="absolute -left-[39px] top-1.5 w-4.5 h-4.5 rounded-full bg-blue-500 border-4 border-white shadow-sm ring-1 ring-blue-500/20" />

                <div className="bg-[#f8fafc]/40 border border-gray-100/80 rounded-xl p-5 hover:bg-white hover:shadow-sm transition-all duration-200">
                  <div className="flex flex-wrap items-center gap-3">
                    <StatusBadge status={item.previousStatus} />
                    <span className="text-gray-400 font-bold">→</span>
                    <StatusBadge status={item.currentStatus} />
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 font-semibold uppercase tracking-wide">
                      Updated By: {item.updatedBy}
                    </span>
                  </div>

                  {item.remarks && (
                    <p className="text-gray-600 text-sm mt-3 leading-relaxed">{item.remarks}</p>
                  )}

                  <p className="text-gray-400 text-xs mt-3 font-medium">
                    {new Date(item.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
