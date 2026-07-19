import { Eye, Pencil } from "lucide-react";
import StatusBadge from "../comman/StatusBadge";
import { useNavigate } from "react-router-dom";



export default function OrderTable({ orders = [] }) {
  const navigate = useNavigate();
  return (
    <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm overflow-hidden transition-all duration-300 hover:shadow-md">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-100">
          <thead className="bg-gray-50/50 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">
            <tr>
              <th className="px-6 py-4">Order ID</th>
              <th className="px-6 py-4">Customer</th>
              <th className="px-6 py-4">Product</th>
              <th className="px-6 py-4">Amount</th>
              <th className="px-6 py-4">Payment</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm">
            {orders.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-20 text-center text-gray-400 font-medium">
                  No Orders Found
                </td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr
                  key={order._id}
                  className="hover:bg-blue-50/10 transition-colors duration-250"
                >
                  <td className="px-6 py-4.5 font-semibold text-blue-600">{order.orderId}</td>
                  <td className="px-6 py-4.5 text-gray-700 font-medium">{order.customerName}</td>
                  <td className="px-6 py-4.5 text-gray-500">{order.productName}</td>
                  <td className="px-6 py-4.5 text-gray-900 font-semibold">₹{order.amount}</td>
                  <td className="px-6 py-4.5">
                    <StatusBadge status={order.paymentStatus} />
                  </td>
                  <td className="px-6 py-4.5">
                    <StatusBadge status={order.orderStatus} />
                  </td>
                  <td className="px-6 py-4.5">
                    <div className="flex gap-2 justify-center">
                      <button
                        onClick={() => navigate(`/orders/${order.orderId}`)}
                        className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-100 flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
                        title="View details"
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        onClick={() => navigate(`/orders/edit/${order.orderId}`)}
                        disabled={order.orderStatus === "Delivered"}
                        className="w-9 h-9 rounded-xl bg-green-50 text-green-600 hover:bg-green-100 flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-green-50 disabled:scale-100"
                        title={order.orderStatus === "Delivered" ? "Delivered orders cannot be edited" : "Edit order"}
                      >
                        <Pencil size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}