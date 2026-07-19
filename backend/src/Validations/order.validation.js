import { z } from "zod";

export const createOrderSchema = z.object({
  customerName: z
    .string()
    .trim()
    .min(3, "Customer name must be at least 3 characters")
    .max(50, "Customer name cannot exceed 50 characters"),

  phoneNumber: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Invalid phone number"),

  productName: z
    .string()
    .trim()
    .min(2, "Product name is required")
    .max(100, "Product name cannot exceed 100 characters"),

  amount: z
    .number({
      required_error: "Amount is required",
      invalid_type_error: "Amount must be a number",
    })
    .positive("Amount must be greater than 0"),

  paymentStatus: z
    .enum(["Pending", "Paid", "Failed"])
    .optional(),

  orderStatus: z
    .enum(["Pending", "Processing", "Shipped", "Delivered"])
    .optional(),
});


export const updateOrderSchema = z.object({
  customerName: z
    .string()
    .trim()
    .min(3, "Customer name must be at least 3 characters")
    .max(50, "Customer name cannot exceed 50 characters")
    .optional(),

  phoneNumber: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Invalid phone number")
    .optional(),

  productName: z
    .string()
    .trim()
    .min(2, "Product name must be at least 2 characters")
    .max(100, "Product name cannot exceed 100 characters")
    .optional(),

  amount: z
    .number({
      invalid_type_error: "Amount must be a number",
    })
    .positive("Amount must be greater than 0")
    .optional(),

  paymentStatus: z
    .enum(["Pending", "Paid", "Failed"])
    .optional(),

  orderStatus: z
    .enum(["Pending", "Processing", "Shipped", "Delivered"])
    .optional(),
})
.refine((data) => Object.keys(data).length > 0, {
  message: "At least one field is required for update",
});

export const getOrdersSchema = z.object({
  orderStatus: z
    .enum(["Pending", "Processing", "Shipped", "Delivered"])
    .optional(),

  paymentStatus: z
    .enum(["Pending", "Paid", "Failed"])
    .optional(),

  customerName: z
    .string()
    .trim()
    .min(1)
    .optional(),

  page: z
    .coerce
    .number()
    .int()
    .positive()
    .optional(),

  limit: z
    .coerce
    .number()
    .int()
    .positive()
    .max(100)
    .optional(),
});



export const orderIdParamSchema = z.object({
  orderId: z
    .string()
    .trim()
    .min(1, "Order ID is required"),
});