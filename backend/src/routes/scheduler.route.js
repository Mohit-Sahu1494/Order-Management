import { Router } from "express";
import { getSchedulerLogs } from "../controllers/Order.controllers.js";

const route = Router();

route.get("/logs", getSchedulerLogs);

export default route;
