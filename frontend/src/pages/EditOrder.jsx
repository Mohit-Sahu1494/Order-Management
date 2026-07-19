import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import { getOrderById, updateOrder } from "../api/order.api";
import LoadingSpinner from "../componets/comman/LoadingSpinner";

export default function EditOrder() {
  const { id: orderId } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [isDelivered, setIsDelivered] = useState(false);

  const [formData, setFormData] = useState({
    customerName: "",
    phoneNumber: "",
    productName: "",
    amount: "",
    paymentStatus: "",
    orderStatus: "",
  });

  const fetchOrder = async () => {
    try {
      setError("");
      const { data } = await getOrderById(orderId);
      const order = data.data.order;

      setFormData({
        customerName: order.customerName,
        phoneNumber: order.phoneNumber,
        productName: order.productName,
        amount: order.amount,
        paymentStatus: order.paymentStatus,
        orderStatus: order.orderStatus,
      });
      setIsDelivered(order.orderStatus === "Delivered");
    } catch (err) {
      setError(err.message || "Failed to load order");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrder();
  }, [orderId]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);
      setError("");

      await updateOrder(orderId, {
        ...formData,
        amount: Number(formData.amount),
      });

      navigate("/orders");
    } catch (err) {
      setError(err.message || "Failed to update order");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <LoadingSpinner message="Loading order..." />;
  }

  if (isDelivered) {
    return (
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-blue-600 mb-6 hover:underline"
        >
          <ArrowLeft size={18} />
          Back
        </button>
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8 text-center">
          <div className="mx-auto w-16 h-16 bg-amber-50 text-amber-500 rounded-full flex items-center justify-center mb-6">
            <span className="text-2xl font-bold">⚠️</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Order Cannot Be Modified</h1>
          <p className="text-gray-500 max-w-md mx-auto mb-6">
            This order has already been <strong>Delivered</strong>. Delivered orders are finalized and cannot be edited.
          </p>
          <button
            onClick={() => navigate("/orders")}
            className="px-5 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition active:scale-95 cursor-pointer font-semibold"
          >
            Back to Orders
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-blue-600 mb-6 hover:underline"
      >
        <ArrowLeft size={18} />
        Back
      </button>

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm">
        <div className="border-b px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-900">Update Order</h1>
          <p className="text-gray-500 mt-1">Order ID: {orderId}</p>
        </div>

        {error && (
          <div className="mx-8 mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-red-700">
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="p-8 grid md:grid-cols-2 gap-6"
        >
          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Customer Name
            </label>
            <input
              name="customerName"
              value={formData.customerName}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Phone Number
            </label>
            <input
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Product Name
            </label>
            <input
              name="productName"
              value={formData.productName}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Amount
            </label>
            <input
              type="number"
              min="1"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Payment Status
            </label>
            <select
              name="paymentStatus"
              value={formData.paymentStatus}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Pending">Pending</option>
              <option value="Paid">Paid</option>
              <option value="Failed">Failed</option>
            </select>
          </div>

          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Order Status
            </label>
            <select
              name="orderStatus"
              value={formData.orderStatus}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Pending">Pending</option>
              <option value="Processing">Processing</option>
              <option value="Shipped">Shipped</option>
              <option value="Delivered">Delivered</option>
            </select>
          </div>

          <div className="md:col-span-2 flex justify-end">
            <button
              type="submit"
              disabled={submitting}
              className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 disabled:opacity-60 transition"
            >
              <Save size={18} />
              {submitting ? "Updating..." : "Update Order"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
