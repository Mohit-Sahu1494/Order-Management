# 📦 Order Management System

A production-grade, highly-responsive Full Stack Order Management System built using **Node.js, Express.js, MongoDB, React.js, and Node Cron**. 

This system features a clean admin panel dashboard, advanced orders lookup with instant filters, automatic status progression scheduler, and strict state machine boundaries.

---

## 🌟 Modern Premium Features

### 💻 Frontend (React + Vite + Tailwind CSS)
- **Responsive Navigation Drawer**: Native mobile drawer slide-in navigation panel with backdrop blurring overlays, optimized for all viewport sizes (Desktop, Tablet, Mobile).
- **Modern Light Theme**: Clean border accents, uniform card containers, and slate/blue typography transitions replacing generic dark backgrounds.
- **Micro-Interactions**: Hover scales (`hover:-translate-y-1`), active clicks (`active:scale-98`), rotating action items, and smooth `cubic-bezier` timing transitions.
- **Instant Filtering**: Dropdown select selections for *Payment Status* and *Order Status* apply filters instantly. Search inputs support keyboard `Enter` key execution.
- **Detailed Timeline logs**: Rendered as a vertical chronological timeline with absolute-position circle node dots.
- **Custom 404 Route**: Graceful wildcard route handling page rendering a friendly error message when visiting invalid routes.
- **Dual-Layer Loading**: Modern glowing skeleton spinner with an outer `animate-ping` fading ring and an inner gradient spinner.

### ⚙️ Backend (Node.js + Express + Mongoose)
- **Native Watch Mode**: Configured standard startup scripts to use Node's native `--watch` flag, resolving third-party startup dependencies like `nodemon`.
- **Validation Guard (Zod)**: Request schema assertions validating headers, query params, and body objects. Includes request shadow overrides protecting Express 5 read-only getters.
- **Delivered Order Modification Lock**: Business rule asserting that Delivered orders are finalized and cannot be modified (fully guarded on both frontend and backend).
- **Auto-Payment on Delivery**: Advancing an order's status to "Delivered" automatically sets its payment status to "Paid" (both manually and through automated scheduler cron cycles).

---

## 🛠 Tech Stack

- **Backend**: Node.js, Express.js (v5), MongoDB Atlas, Mongoose ODM, Node Cron, Zod Validator.
- **Frontend**: React.js (v19), Vite, Tailwind CSS (v4), Axios Client, Lucide React Icons.

---

## 📂 Repository Layout

```
Order-Management/
├── backend/
│   ├── src/
│   │   ├── config/        # Environment configurations, Database connections, Cron rules
│   │   ├── controllers/   # Route handler actions
│   │   ├── middleware/    # Validation and global error handler middlewares
│   │   ├── models/        # Order, StatusHistory, and SchedulerLog schemas
│   │   ├── repostories/   # Database query abstractions
│   │   ├── routes/        # Router mounts
│   │   ├── service/       # Business logic (Order processing, Scheduler runs)
│   │   └── utils/         # ApiError and ApiResponse wrapper classes
│   ├── app.js             # Express application configuration
│   ├── index.js           # Server listener entry
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── api/           # Axios network configurations & order endpoints
│   │   ├── componets/     # Layout, Sidebar, Navbar, and custom common controls
│   │   ├── pages/         # Dashboard, Orders List, Create, Edit, Details, and 404 views
│   │   ├── App.jsx        # Routing mounts
│   │   ├── index.css      # Core styles & transitions
│   │   └── main.jsx       # Client bundle mount
│   └── package.json
│
└── README.md
```

---

## ⚡ Setup & Installation

### 1. Clone the repository
```bash
git clone https://github.com/Mohit-Sahu1494/Order-Management.git
cd Order-Management
```

### 2. Backend Configurations
```bash
cd backend
npm install
```
Create a `.env` file in the `backend/` directory:
```env
PORT=8000
DB_NAME=Order-Management
DB_URL=mongodb+srv://<username>:<password>@cluster0.mongodb.net
```
Start the backend server in dev watch mode:
```bash
npm run dev
```
*(Prints: `Server running on port 8000` & `Database connected Successfull`)*

### 3. Frontend Configurations
```bash
cd ../frontend
npm install
```
Create a `.env` file in the `frontend/` directory:
```env
VITE_API_URL=http://localhost:8000/api/v1
```
Start the frontend development server:
```bash
npm run dev
```
*(Runs client server locally at `http://localhost:5173`)*

---

## 📌 API Route Mappings

| Method | Endpoint | Description | Query/Params |
| :--- | :--- | :--- | :--- |
| **GET** | `/api/v1/check-health` | Server Health Status | None |
| **GET** | `/api/v1/dashboard/stats` | Retrieve Dashboard Analytics | None |
| **GET** | `/api/v1/orders` | Retrieve filtered & paginated orders list | `page`, `limit`, `orderStatus`, `paymentStatus`, `customerName` |
| **GET** | `/api/v1/orders/:orderId` | Retrieve order details & status logs | `:orderId` (params) |
| **POST** | `/api/v1/orders` | Create a new order | Body (JSON) |
| **PUT** | `/api/v1/orders/:orderId` | Update an existing order details | `:orderId` (params), Body (JSON) |
| **GET** | `/api/v1/scheduler/logs` | Fetch cron scheduler executions | None |

---

## 🔄 Order Lifecycle & Business Automation

```
[Pending] ──(Cron shifts after 10m)──> [Processing] ──(Cron shifts after 10m)──> [Shipped] ──(Cron shifts after 10m)──> [Delivered]
                                                                                                                │
                                                                                                     (Auto updates payment status)
                                                                                                                ▼
                                                                                                          [Payment: Paid]
                                                                                                                &
                                                                                                          [Locked: Read-Only]
```

### 🔒 Automation Rules
1. **Cron Progression**: The background cron task runs every **5 minutes**. It checks for orders that haven't been updated for **10 minutes** and automatically pushes them to the next status level.
2. **Auto-Paid on Delivery**: Whenever an order status transitions to `Delivered` (whether via automatic cron schedule or manual update), its `paymentStatus` is immediately set to `Paid`.
3. **Delivered Freeze**: Once an order status is `Delivered`, it is finalized. The edit actions on the UI are locked (disabled with tooltips or hidden), and any manual API PUT requests are blocked on the backend.

---

## 👨‍💻 Author

**Mohit Sahu**
- GitHub: [Mohit-Sahu1494](https://github.com/Mohit-Sahu1494)
- Repository: [Order-Management](https://github.com/Mohit-Sahu1494/Order-Management)