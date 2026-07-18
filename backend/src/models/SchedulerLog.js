import mongoose from "mongoose";

const schedulerLogSchema = new mongoose.Schema(
  {
    executionTime: {
      type: Date,
      default: Date.now,
    },

    totalOrdersChecked: {
      type: Number,
      default: 0,
    },

    totalOrdersUpdated: {
      type: Number,
      default: 0,
    },

    status: {
      type: String,
      enum: ["Success", "Failed"],
      required: true,
    },

    errorMessage: {
      type: String,
      default: "",
    },

    executionDuration: {
      type: Number, // milliseconds
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const SchedulerLog = mongoose.model(
  "SchedulerLog",
  schedulerLogSchema
);

export default SchedulerLog;