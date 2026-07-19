import Order from "../models/order.model.js";
import StatusHistory from "../models/statusHistory.model.js";
import SchedulerLog from "../models/SchedulerLog.js";

export const runScheduler = async () => {
  const startTime = Date.now();

  try {
    const tenMinutesAgo = new Date(Date.now() - 10 * 60 * 1000);
// const thirtySecondsAgo = new Date(Date.now() - 30 * 1000);
    const orders = await Order.find({
      updatedAt: { $lte: thirtySecondsAgo },
      orderStatus: { $ne: "Delivered" },
    });

    let updatedOrders = 0;

    const nextStatus = {
      Pending: "Processing",
      Processing: "Shipped",
      Shipped: "Delivered",
    };

    for (const order of orders) {
      const previousStatus = order.orderStatus;

      order.orderStatus = nextStatus[previousStatus];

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

    console.log("Scheduler executed successfully");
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