import crypto from "crypto";
import ApiError from "../utils/ApiError.js";
import { HTTP_STATUS } from "../config/http.js";
import orderRepository from "../repostories/order.repository.js";
import Order from "../models/Order.model.js";


class OrderService{

    async createOrderService(data){

    data.customerName = data.customerName.trim();
    data.productName = data.productName.trim();

    data.paymentStatus ??= "Pending";
    data.orderStatus = "Pending";

    data.orderId =
        `ORD-${crypto.randomUUID().slice(0,8).toUpperCase()}`;

    if (data.amount <= 0) {
        throw new ApiError(
            HTTP_STATUS.BAD_REQUEST,
            "Amount should be greater than 0"
        );
    }

    const order = await orderRepository.createOrderRepo(data);

    // await createStatusHistoryRepo({
    //     orderId: order._id,
    //     previousStatus: "Pending",
    //     currentStatus: "Pending",
    //     updatedBy: "Admin",
    //     remarks: "Order Created"
    // });

    return order;
    }


    async updateOrderService (id, data){

  const existingOrder = await orderRepository.findByOrderId(id);

  if (!existingOrder) {
    throw new ApiError(
      HTTP_STATUS.NOT_FOUND,
      "Order not found"
    );
  }

  if (existingOrder.orderStatus === "Delivered") {
    throw new ApiError(
      HTTP_STATUS.BAD_REQUEST,
      "Delivered orders cannot be modified"
    );
  }

  if (data.orderStatus === "Delivered") {
    data.paymentStatus = "Paid";
  }

  if ( data.orderStatus && data.orderStatus !== existingOrder.orderStatus) {

    await orderRepository.createOrderStatusHistory({
      orderId: existingOrder._id,
      previousStatus: existingOrder.orderStatus,
      currentStatus: data.orderStatus,
      updatedBy: "Admin",
      remarks: "Order updated manually",
    });
  }
  return await orderRepository.updateOrderRepo(existingOrder._id, data);
}
async getOrdersService(query) {
  const filter = {};

  if (query.orderStatus) {
    filter.orderStatus = query.orderStatus;
  }

  if (query.paymentStatus) {
    filter.paymentStatus = query.paymentStatus;
  }

  if (query.customerName) {
    filter.customerName = {
      $regex: query.customerName,
      $options: "i",
    };
  }

 const page = Math.max(Number(query.page) || 1, 1);
const limit = Math.max(Number(query.limit) || 10, 1);

const skip = (page - 1) * limit;

  const orders = await orderRepository.getOrdersRepo(
    filter,
    skip,
    limit
  );

  const totalOrders = await orderRepository.getOrdersCountRepo(filter);

  return {
    orders,
    pagination: {
      totalOrders,
      currentPage: page,
      totalPages: Math.ceil(totalOrders / limit),
      limit,
      hasNextPage: page < Math.ceil(totalOrders / limit),
      hasPrevPage: page > 1,
    },
  };
}

async  getOrderByIdService(id) {
  const data = await orderRepository.findByOrderId(id);
  if (!data) {
    throw new ApiError(404, "Order not found");
  }

  return orderRepository.getOrderByIdRepo(data._id);
}

async getDashboardStatsService() {
  const [totalOrders, pending, processing, shipped, delivered, recentOrders] =
    await Promise.all([
      Order.countDocuments(),
      Order.countDocuments({ orderStatus: "Pending" }),
      Order.countDocuments({ orderStatus: "Processing" }),
      Order.countDocuments({ orderStatus: "Shipped" }),
      Order.countDocuments({ orderStatus: "Delivered" }),
      Order.find().sort({ createdAt: -1 }).limit(5),
    ]);

  return {
    stats: {
      totalOrders,
      pending,
      processing,
      shipped,
      delivered,
    },
    recentOrders,
  };
}

}

export default new OrderService();

