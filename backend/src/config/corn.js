import cron from "node-cron";
import { runScheduler } from "../service/scheduler.service.js";

export const startCron = () => {
  cron.schedule("*/5 * * * *", async () => {
    console.log("Scheduler Running...");
    await runScheduler();
  });
};