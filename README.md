# 📦 Order Management System

A Full Stack Order Management System built using **Node.js, Express.js, MongoDB, React.js, and Node Cron**.

This project was developed as a technical assignment to demonstrate backend architecture, REST API development, scheduler implementation, and frontend dashboard development.

---

## 🚀 Features

### Backend

- Create Order
- Get All Orders
- Get Order By ID
- Update Order
- Delete Order
- Filter Orders by Status
- Secret Key Authentication
- Global Error Handling
- API Response Wrapper
- Async Error Handler

### Scheduler

- Runs every **5 minutes**
- Automatically updates order status every **10 minutes**
- Maintains Order Status History
- Stores Scheduler Execution Logs

### Frontend

- React Dashboard
- Orders Table
- Status Filter
- Refresh Button
- Loading State
- Empty State
- Error Handling

---

# 🛠 Tech Stack

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- Node Cron

## Frontend

- React.js
- Vite
- Tailwind CSS
- Axios

---

# 📂 Project Structure

```
Order-Management/

├── backend/
│   ├── config/
│   ├── controllers/
│   ├── cron/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── app.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   └── package.json
│
└── README.md
```

---

# 📦 Installation

## Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/Order-Management.git
```

```
cd Order-Management
```

---

# Backend Setup

```
cd backend
npm install
```

Create a `.env` file.

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
SECRET_KEY=your_secret_key
```

Run backend

```
npm run dev
```

---

# Frontend Setup

```
cd frontend
npm install
npm run dev
```

---

# 📌 API Endpoints

| Method | Endpoint | Description |
|----------|--------------------|----------------|
| POST | /api/orders | Create Order |
| GET | /api/orders | Get All Orders |
| GET | /api/orders/:id | Get Order By ID |
| PUT | /api/orders/:id | Update Order |
| DELETE | /api/orders/:id | Delete Order |
| GET | /api/orders?status=Pending | Filter Orders |

---

# 🔄 Order Status Flow

```
Pending
    ↓
Processing
    ↓
Shipped
    ↓
Delivered
```

Scheduler automatically updates the order status every **10 minutes**.

---

# 📊 Database Collections

- Orders
- StatusHistory
- SchedulerLogs

---

# 🔐 Authentication

Every protected API requires a secret key.

```
x-secret-key: your_secret_key
```

---

# 🧪 Scheduler

Runs every **5 minutes**.

Responsibilities:

- Check pending orders
- Update order status
- Save status history
- Save scheduler logs

---

# 📸 Screenshots

Add dashboard screenshots here after implementation.

---

# 📄 License

This project is developed for educational and assignment purposes.

---

## 👨‍💻 Author

**Mohit Sahu**

GitHub: https://github.com/Mohit-Sahu1494