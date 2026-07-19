import ApiResponse from "../utils/ApiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";
import OrderService from "../service/Order.service.js";
import { HTTP_STATUS } from "../config/http.js";

export const getDashboardStats = asyncHandler(async (req, res) => {
  const data = await OrderService.getDashboardStatsService();

  return res.status(HTTP_STATUS.OK).json(
    new ApiResponse(
      HTTP_STATUS.OK,
      data,
      "Dashboard stats fetched successfully"
    )
  );
});
