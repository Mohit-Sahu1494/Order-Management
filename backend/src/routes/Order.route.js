import { Router } from "express";
import { HTTP_STATUS } from "../config/http.js";
import ApiResponse from "../utils/ApiResponse.js";
import validate from "../middleware/validate.js";
import { createOrderSchema, getOrdersSchema, updateOrderSchema } from "../Validations/order.validation.js";
import { createOrder, getOrderById, getOrders, updateOrder } from "../controllers/Order.controllers.js";
const route=Router();
route.post("/",validate(createOrderSchema),createOrder);
route.put("/:orderId",validate(updateOrderSchema),updateOrder);
route.get("/",validate(getOrdersSchema),getOrders);
route.get("/:orderId",validate(updateOrderSchema),getOrderById);

export default route