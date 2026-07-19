import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";
import OrderService from "../service/Order.service.js";
import { getSchedulerLogsService } from "../service/scheduler.service.js";
import { HTTP_STATUS } from "../config/http.js";


export const createOrder = asyncHandler(async (req, res) => {
    const data=req.body;
  const order = await OrderService.createOrderService(data);

  if (!order) {
    throw new ApiError(
      HTTP_STATUS.INTERNAL_SERVER_ERROR,
      "Failed to create order"
    );
  }


  return res.status(HTTP_STATUS.CREATED).json(
    new ApiResponse(
      HTTP_STATUS.CREATED,
      order,
      "Order created successfully"
    )
  );
});




export const updateOrder = asyncHandler(async (req, res) => {
  const { orderId } = req.params;
  const data = req.body;

  const updatedOrder = await OrderService.updateOrderService(orderId, data);
  if (!updatedOrder) {
    throw new ApiError(
      HTTP_STATUS.NOT_FOUND,
      "Order not found"
    );
  }

  return res.status(HTTP_STATUS.OK).json(
    new ApiResponse(
      HTTP_STATUS.OK,
      updatedOrder,
      "Order updated successfully"
    )
  );
});


export const getOrders = asyncHandler(async (req, res) => {
  const orders = await OrderService.getOrdersService(req.query);

  return res.status(HTTP_STATUS.OK).json(
    new ApiResponse(
      HTTP_STATUS.OK,
      orders,
      "Orders fetched successfully"
    )
  );
});


export const getOrderById = asyncHandler(async (req, res) => {
  const { orderId } = req.params;

  const order = await OrderService.getOrderByIdService(orderId)

  return res.status(200).json(
    new ApiResponse(
      200,
      order,
      "Order fetched successfully"
    )
  );
});


export const getSchedulerLogs = asyncHandler(async (req, res) => {
  const logs = await getSchedulerLogsService();

  return res.status(HTTP_STATUS.OK).json(
    new ApiResponse(
      HTTP_STATUS.OK,
      { logs },
      "Scheduler logs fetched successfully"
    )
  );
});