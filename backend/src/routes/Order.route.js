import { Router } from "express";
import validate from "../middleware/validate.js";
import {
  createOrderSchema,
  getOrdersSchema,
  updateOrderSchema,
  orderIdParamSchema,
} from "../Validations/order.validation.js";
import {
  createOrder,
  getOrderById,
  getOrders,
  updateOrder,
} from "../controllers/Order.controllers.js";

const route = Router();

route.post("/", validate(createOrderSchema), createOrder);
route.get("/", validate(getOrdersSchema, "query"), getOrders);
route.get("/:orderId", validate(orderIdParamSchema, "params"), getOrderById);
route.put(
  "/:orderId",
  validate(orderIdParamSchema, "params"),
  validate(updateOrderSchema),
  updateOrder
);

export default route;
