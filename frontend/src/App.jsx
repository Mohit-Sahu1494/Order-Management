import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./componets/layout/Layout";

import Dashboard from "./pages/Dashboard";
import Orders from "./pages/Orders";
import CreateOrder from "./pages/CreateOrder";
import SchedulerLogs from "./pages/SchedulerLogs";
import EditOrder from "./pages/EditOrder";
import OrderDetails from "./pages/OrderDetails";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/orders/create" element={<CreateOrder />} />
          <Route
            path="/scheduler-logs"
            element={<SchedulerLogs />}
          />
          <Route path="/orders/edit/:id" element={<EditOrder />} />
          <Route path="/orders/:id" element={<OrderDetails />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;