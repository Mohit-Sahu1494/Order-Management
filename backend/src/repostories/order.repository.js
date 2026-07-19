import Order from "../models/Order.model.js";
import StatusHistory from "../models/StatusHistory.model.js";
import SchedulerLog from '../models/SchedulerLog.js'

class OrderRepository {

    async createOrderRepo(data) {
        return await Order.create(data);
    }
    async getAllOrdersRepo() {
        return await Order.find();
    }
    async findByOrderId(orderId){
      return await Order.findOne({orderId:orderId});
    }
    async getOrderByIdRepo(id) {
        return await Order.findById(id);
    }
    async updateOrderRepo(id,data) {
        return await Order.findByIdAndUpdate(id, data, {
            new: true,
            runValidators: true,
        });
    }
    async deleteOrderRepo() {
        return await Order.findByIdAndDelete(id);
    }
    async createOrderStatusHistory(data){
       return await StatusHistory.create(data);
    }
    
    async getOrdersRepo(filter, skip, limit) {
  return await Order.find(filter)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);
}
async getOrdersCountRepo(filter) {
  return await Order.countDocuments(filter);
}


async  getOrderByIdRepo(id) {
  const order = await Order.findById(id);

  const statusHistory = await StatusHistory.find({
    orderId: id,
  }).sort({ createdAt: -1 });

  return {
    order,
    statusHistory,
  };
}
async getSchedulerLogsRepo() {
  return await SchedulerLog.find()
    .sort({ createdAt: -1 });
}

}

export default new OrderRepository();