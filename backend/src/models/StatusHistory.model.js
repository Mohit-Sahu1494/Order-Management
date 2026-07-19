import mongoose from "mongoose";

const statusHistorySchema = new mongoose.Schema(
  {
    orderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Order",
      required: true,
    },

    previousStatus: {
      type: String,
      enum: ["Pending", "Processing", "Shipped", "Delivered"],
      required: true,
    },

    currentStatus: {
      type: String,
      enum: ["Pending", "Processing", "Shipped", "Delivered"],
      required: true,
    },

    updatedBy: {
      type: String,
      enum: ["Scheduler", "Admin"],
      default: "Scheduler",
    },

    remarks: {
      type: String,
      default: "",
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const StatusHistory =
  mongoose.models.StatusHistory ||
  mongoose.model("StatusHistory", statusHistorySchema);

export default StatusHistory;