import API from "./Api";

export const getDashboardStats = () => {
  return API.get("/dashboard/stats");
};

export const getOrders = (params) => {
  return API.get("/orders", { params });
};

export const getOrderById = (orderId) => {
  return API.get(`/orders/${orderId}`);
};

export const createOrder = (data) => {
  return API.post("/orders", data);
};

export const updateOrder = (orderId, data) => {
  return API.put(`/orders/${orderId}`, data);
};

export const getSchedulerLogs = () => {
  return API.get("/scheduler/logs");
};
