import Order from "../models/Order.model.js";
import StatusHistory from "../models/StatusHistory.model.js";
import SchedulerLog from "../models/SchedulerLog.js";
import orderRepository from "../repostories/order.repository.js";

export const runScheduler = async () => {
  const startTime = Date.now();

  try {
    const tenMinutesAgo = new Date(Date.now() - 10 * 60 * 1000);
    const orders = await Order.find({
      updatedAt: { $lte: tenMinutesAgo },
      orderStatus: { $in: ["Pending", "Processing", "Shipped"] },
    });

    let updatedOrders = 0;

    const nextStatus = {
      Pending: "Processing",
      Processing: "Shipped",
      Shipped: "Delivered",
    };

    for (const order of orders) {
      const previousStatus = order.orderStatus;
      const newStatus = nextStatus[previousStatus];

      if (!newStatus) continue;

      order.orderStatus = newStatus;
      if (newStatus === "Delivered") {
        order.paymentStatus = "Paid";
      }

      await order.save();

      await StatusHistory.create({
        orderId: order._id,
        previousStatus,
        currentStatus: order.orderStatus,
        updatedBy: "Scheduler",
        remarks: "Status updated automatically",
      });

      updatedOrders++;
    }

    await SchedulerLog.create({
      executionTime: new Date(),
      totalOrdersChecked: orders.length,
      totalOrdersUpdated: updatedOrders,
      executionDuration: Date.now() - startTime,
      status: "Success",
    });

    console.log(
      `Scheduler executed: checked ${orders.length}, updated ${updatedOrders}`
    );
  } catch (error) {
    console.log(error);

    await SchedulerLog.create({
      executionTime: new Date(),
      totalOrdersChecked: 0,
      totalOrdersUpdated: 0,
      executionDuration: Date.now() - startTime,
      status: "Failed",
      errorMessage: error.message,
    });
  }
};

export const getSchedulerLogsService = async () => {
  return orderRepository.getSchedulerLogsRepo();
};