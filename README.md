# 🎓 Razorpay Course Marketplace

A full-stack e-learning platform with shopping cart functionality and Razorpay payment integration. Users can browse courses, add multiple courses to cart, and complete purchases with a single payment transaction.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Razorpay](https://img.shields.io/badge/Razorpay-0C2451?style=for-the-badge&logo=razorpay&logoColor=white)

---

## 🎯 Features

- 🛒 **Shopping Cart** - Add multiple courses before checkout
- 💳 **Razorpay Integration** - Secure payment gateway
- 📊 **Order Management** - Track pending and completed orders
- ✅ **Purchase Validation** - Prevent duplicate course purchases
- 🎓 **Course Access** - View purchased course content
- 💾 **Persistent Cart** - Cart saved in localStorage

---

## 🏗️ System Architecture

```mermaid
graph TB
    subgraph "Client (React)"
        A[User] --> B[Browse Courses]
        B --> C[Add to Cart]
        C --> D[Cart Page]
        D --> E[Checkout]
    end
    
    subgraph "Server (Express + Node.js)"
        E --> F[POST /cart/checkout]
        F --> G[Validate Course IDs]
        G --> H[Check Purchased Courses]
        H --> I[Calculate Total Amount]
        I --> J[Create Razorpay Order]
        J --> K[Store Pending Order]
        K --> L[Return Order ID]
    end
    
    subgraph "Razorpay"
        L --> M[Payment Gateway]
        M --> N[User Completes Payment]
        N --> O[Payment Success]
    end
    
    subgraph "Order Completion"
        O --> P[POST /complete-order]
        P --> Q[Verify Payment Status]
        Q --> R[Update Order Status]
        R --> S[Save to orders.json]
        S --> T[Grant Course Access]
    end
    
    T --> U[GET /purchased-courses]
    U --> V[Display 'Visit Course' Button]
    
    style F fill:#4CAF50
    style P fill:#2196F3
    style U fill:#FF9800
    style M fill:#9C27B0
```

---

## 🔄 Use Case Diagram

```mermaid
graph LR
    subgraph Users
        U1((User))
    end
    
    subgraph "Use Cases"
        UC1[Browse Courses]
        UC2[Add to Cart]
        UC3[Remove from Cart]
        UC4[Checkout Cart]
        UC5[Make Payment]
        UC6[View Purchased Courses]
        UC7[Access Course Content]
    end
    
    subgraph "System"
        S1[Course Catalog]
        S2[Shopping Cart]
        S3[Payment Gateway]
        S4[Order Management]
        S5[Course Access]
    end
    
    U1 --> UC1
    U1 --> UC2
    U1 --> UC3
    U1 --> UC4
    U1 --> UC5
    U1 --> UC6
    U1 --> UC7
    
    UC1 --> S1
    UC2 --> S2
    UC3 --> S2
    UC4 --> S2
    UC5 --> S3
    UC6 --> S4
    UC7 --> S5
    
    S3 --> S4
    S4 --> S5
    
    style U1 fill:#FF6B6B
    style UC5 fill:#4ECDC4
    style S3 fill:#95E1D3
```

---

## 🔌 Backend API Endpoints

### 1️⃣ **Get All Courses**
```http
GET /
```
**Response:**
```json
[
  {
    "id": "64fa1c9e3b7d92001c4a7f21",
    "name": "Node.js Fundamentals Course",
    "price": 4999,
    "image": "https://..."
  }
]
```

---

### 2️⃣ **Cart Checkout**
```http
POST /cart/checkout
```
**Request Body:**
```json
{
  "courseIds": ["64fa1c9e3b7d92001c4a7f21", "64fb2d7a9f4c11002e6d3c48"],
  "user": {
    "name": "Varun",
    "mobile": "7894561230"
  }
}
```

**Backend Logic:**
1. ✅ Validate all course IDs exist in `courses.json`
2. ✅ Check if any courses are already purchased
3. ✅ Filter out purchased courses
4. ✅ Calculate total amount from backend (security)
5. ✅ Create Razorpay order with total amount
6. ✅ Store pending order in `orders.json`

**Response:**
```json
{
  "orderId": "order_xyz123",
  "totalAmount": 7998,
  "courses": [
    {
      "id": "64fa1c9e3b7d92001c4a7f21",
      "name": "Node.js Fundamentals Course",
      "price": 4999
    },
    {
      "id": "64fb2d7a9f4c11002e6d3c48",
      "name": "The Complete JavaScript Course",
      "price": 2999
    }
  ]
}
```

**Error Responses:**
- `400` - Invalid course ID
- `409` - All courses already purchased

---

### 3️⃣ **Complete Order**
```http
POST /complete-order
```
**Request Body:**
```json
{
  "orderId": "order_xyz123",
  "userName": "Varun",
  "userContact": "7894561230"
}
```

**Backend Logic:**
1. ✅ Find pending order by `orderId`
2. ✅ Verify payment status with Razorpay API
3. ✅ Update order status to "paid"
4. ✅ Add user details and timestamp
5. ✅ Write entire `ordersJson` array to file (not single object)

**Response:**
```json
{
  "message": "Order has been paid successfully",
  "status": "success"
}
```

**Error Responses:**
- `400` - Order ID missing or invalid
- `400` - Payment not completed
- `404` - Order not found

---

### 4️⃣ **Get Purchased Courses**
```http
GET /purchased-courses
```

**Backend Logic:**
1. ✅ Filter orders with status "paid"
2. ✅ Handle both old format (`courseId`) and new format (`courses` array)
3. ✅ Extract all course IDs
4. ✅ Remove duplicates

**Response:**
```json
{
  "purchasedCourseIds": [
    "64fa1c9e3b7d92001c4a7f21",
    "64fb2d7a9f4c11002e6d3c48"
  ]
}
```

---

## 📊 Data Structure

### `orders.json` Schema
```json
[
  {
    "orderId": "order_xyz123",
    "orderStatus": "paid",
    "userName": "Varun",
    "userContact": "7894561230",
    "courses": [
      {
        "courseId": "64fa1c9e3b7d92001c4a7f21",
        "courseName": "Node.js Fundamentals Course"
      },
      {
        "courseId": "64fb2d7a9f4c11002e6d3c48",
        "courseName": "The Complete JavaScript Course"
      }
    ],
    "totalAmount": 7998,
    "createdAt": "2025-12-07T00:44:17+05:30",
    "paidAt": "2025-12-07T00:50:00+05:30"
  }
]
```

---

## 🔐 Security Features

### ✅ Server-Side Price Calculation
- **Never trust frontend prices**
- Backend calculates total from `courses.json`
- Prevents price manipulation attacks

### ✅ Duplicate Purchase Prevention
- Checks `orders.json` for already purchased courses
- Filters out purchased courses before creating order
- Returns 409 error if all courses already owned

### ✅ Payment Verification
- Verifies payment status with Razorpay API
- Only updates order after confirming payment
- Prevents fraudulent order completion

### ✅ Order Validation
- Validates course IDs exist before creating order
- Checks order exists and is pending before completion
- Atomic updates to prevent race conditions

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v16+)
- Razorpay Account (Test/Live keys)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/razorpay-course-marketplace.git
cd razorpay-course-marketplace
```

2. **Install server dependencies**
```bash
cd server
npm install
```

3. **Install client dependencies**
```bash
cd ../client
npm install
```

4. **Configure environment variables**

Create `.env` in `server/` directory:
```env
RZP_TEST_KEY_ID=your_razorpay_key_id
RZP_TEST_CLIENT_SECRET=your_razorpay_secret
```

5. **Run the application**

Terminal 1 (Server):
```bash
cd server
npm start
```

Terminal 2 (Client):
```bash
cd client
npm run dev
```

6. **Access the application**
- Frontend: `http://localhost:5173`
- Backend: `http://localhost:4000`

---

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Razorpay SDK** - Payment integration
- **File System (fs)** - JSON-based data storage

### Frontend
- **React** - UI library
- **React Router** - Client-side routing
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Context API** - State management

---

## 📝 Key Implementation Details

### 🔄 Backward Compatibility
The backend supports both old and new order formats:
- **Old format**: Single course per order
- **New format**: Multiple courses per order

This ensures existing orders continue to work after implementing the cart feature.

### 💾 Data Persistence
- **Cart**: Stored in `localStorage` (client-side)
- **Orders**: Stored in `orders.json` (server-side)
- **Courses**: Stored in `courses.json` (server-side)

### 🎯 Critical Bug Fixes
1. ✅ Fixed array-to-object conversion in `writeFile`
2. ✅ Added null checks for purchased course validation
3. ✅ Proper error handling for duplicate purchases

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

**Varun**

---

## 🙏 Acknowledgments

- Razorpay for payment gateway integration
- React team for the amazing framework
- Tailwind CSS for beautiful styling
