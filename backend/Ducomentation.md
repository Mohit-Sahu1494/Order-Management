# 📦 Order Management System Backend API Documentation

> Backend API Documentation for the Order Management System Assignment

**Base URL**

```http
http://localhost:5000/api
```

---

# Response Format

## Success Response

```json
{
    "success": true,
    "statusCode": 200,
    "message": "Success Message",
    "data": {}
}
```

## Error Response

```json
{
    "success": false,
    "statusCode": 400,
    "message": "Error Message"
}
```

---

# 1️⃣ Create Order

## Endpoint

```http
POST /orders
```

## Description

Creates a new order and initializes its status history.

---

## Request Body

```json
{
    "customerName": "Mohit Sahu",
    "phoneNumber": "9876543210",
    "productName": "Laptop",
    "amount": 50000,
    "paymentStatus": "Pending"
}
```

---

## Validation

| Field | Type | Required |
|--------|------|----------|
| customerName | String | ✅ |
| phoneNumber | String | ✅ |
| productName | String | ✅ |
| amount | Number | ✅ |
| paymentStatus | Paid / Pending | ✅ |

---

## Success Response

```json
{
    "success": true,
    "statusCode": 201,
    "message": "Order Created Successfully",
    "data": {
        "_id": "...",
        "orderId": "ORD-1001",
        "customerName": "Mohit Sahu",
        "phoneNumber": "9876543210",
        "productName": "Laptop",
        "amount": 50000,
        "paymentStatus": "Pending",
        "orderStatus": "Pending"
    }
}
```

---

# 2️⃣ Get All Orders

## Endpoint

```http
GET /orders
```

---

## Query Parameters

| Parameter | Description |
|------------|-------------|
| page | Page Number |
| limit | Number of records |
| customerName | Search by customer |
| orderStatus | Filter |
| paymentStatus | Filter |

---

### Example

```http
GET /orders?page=1&limit=10
```

```http
GET /orders?customerName=mohit
```

```http
GET /orders?paymentStatus=Paid
```

```http
GET /orders?orderStatus=Pending
```

---

## Success Response

```json
{
    "success": true,
    "statusCode": 200,
    "message": "Orders fetched successfully",
    "data": {
        "orders": [],
        "pagination": {
            "totalOrders": 25,
            "currentPage": 1,
            "totalPages": 3,
            "hasNextPage": true,
            "hasPrevPage": false
        }
    }
}
```

---

# 3️⃣ Get Single Order

## Endpoint

```http
GET /orders/:id
```

---

## Example

```http
GET /orders/687af2345ab8
```

---

## Success Response

```json
{
    "success": true,
    "statusCode": 200,
    "message": "Order fetched successfully",
    "data": {
        "order": {
            "_id": "...",
            "orderId": "ORD-1001",
            "customerName": "Mohit",
            "phoneNumber": "9876543210",
            "productName": "Laptop",
            "amount": 50000,
            "paymentStatus": "Paid",
            "orderStatus": "Shipped",
            "createdAt": "2026-07-19T10:30:00Z"
        },
        "statusHistory": [
            {
                "previousStatus": "Pending",
                "newStatus": "Processing",
                "createdAt": "2026-07-19T11:00:00Z"
            },
            {
                "previousStatus": "Processing",
                "newStatus": "Shipped",
                "createdAt": "2026-07-19T11:30:00Z"
            }
        ]
    }
}
```

---

# 4️⃣ Update Order

## Endpoint

```http
PUT /orders/:id
```

---

## Request Body

```json
{
    "customerName": "Mohit Sahu",
    "phoneNumber": "9876543210",
    "productName": "MacBook Pro",
    "amount": 85000,
    "paymentStatus": "Paid",
    "orderStatus": "Processing"
}
```

---

## Success Response

```json
{
    "success": true,
    "statusCode": 200,
    "message": "Order Updated Successfully",
    "data": {
        "_id": "...",
        "orderStatus": "Processing"
    }
}
```

---

# 5️⃣ Dashboard

## Endpoint

```http
GET /dashboard
```

---

## Description

Returns dashboard analytics.

---

## Success Response

```json
{
    "success": true,
    "statusCode": 200,
    "message": "Dashboard fetched successfully",
    "data": {
        "totalOrders": 150,
        "pendingOrders": 20,
        "processingOrders": 15,
        "shippedOrders": 40,
        "deliveredOrders": 75,
        "paidOrders": 120,
        "unpaidOrders": 30,
        "totalRevenue": 540000,
        "recentOrders": []
    }
}
```

---

# 6️⃣ Scheduler Logs

## Endpoint

```http
GET /scheduler/logs
```

---

## Description

Returns execution history of the scheduler.

---

## Success Response

```json
{
    "success": true,
    "statusCode": 200,
    "message": "Scheduler Logs fetched successfully",
    "data": {
        "logs": [
            {
                "_id": "...",
                "executionTime": "2026-07-19T12:00:00Z",
                "totalOrdersChecked": 20,
                "totalOrdersUpdated": 5,
                "executionDuration": 105,
                "status": "Success"
            }
        ]
    }
}
```

---

# Status Values

## Order Status

| Value |
|--------|
| Pending |
| Processing |
| Shipped |
| Delivered |

---

## Payment Status

| Value |
|--------|
| Pending |
| Paid |

---

# Pagination Format

```json
{
    "pagination": {
        "totalOrders": 100,
        "currentPage": 1,
        "totalPages": 10,
        "hasNextPage": true,
        "hasPrevPage": false
    }
}
```

---

# HTTP Status Codes

| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Created |
| 400 | Validation Error |
| 404 | Resource Not Found |
| 500 | Internal Server Error |

---

# Backend Folder Structure
```
backend/
│
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── repositories/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── validations/
│ 
│
├── index.js
├── app.js
├── package.json
└── .env
```
---

# Workflow

```
Client
   │
   ▼
Routes
   │
   ▼
Controller
   │
   ▼
Service
   │
   ▼
Repository
   │
   ▼
MongoDB
```

---

# Scheduler Workflow

```
Pending
      │
      ▼
Processing
      │
      ▼
Shipped
      │
      ▼
Delivered
```

Every scheduler execution:

- Finds eligible orders
- Updates order status
- Creates a Status History record
- Creates a Scheduler Log entry

---

# Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- Zod Validation
- Node Cron
- MVC + Repository Pattern
- REST API