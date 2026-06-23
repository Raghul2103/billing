# YUVIRAA SILKS - Billing & Inventory Management System

A full-stack ERP, Billing, and Inventory management application designed specifically for textile retail and wholesale operations.

## 🚀 Technology Stack

*   **Frontend:** React 19, Vite, Material UI (MUI v7), TailwindCSS v4, React Router v7, Axios, Recharts (Charts & Metrics), React-Toastify.
*   **Backend:** Node.js, Express, MongoDB (via Mongoose ODM).
*   **APIs & Data:** Cookie-based session management, JWT authentication, and Excel parsing with `xlsx` for bulk stock uploading.

---

## 🔑 Default Admin Credentials

Use these credentials to log in to the admin panel:
*   **Email:** `admin@gmail.com`
*   **Password:** `12345678`

---

## 📦 Key Features

1.  **Analytical Dashboard:** Displays crucial business KPIs (Total Sales, Total Purchases, unique Customer counts, and Vendor counts), monthly analytics graphs, and interactive pie charts.
2.  **Sales & Billing:** Live invoices with subtotal, tax calculations, dynamic billing, and printable records.
3.  **Real-Time Inventory:** Track stock availability, categories, fabric details, and colors.
4.  **Bulk Product Upload:** Upload hundreds of products instantly using our bulk Excel template.
5.  **Supplier & Customer Profiles:** Complete customer and vendor directories tracking sales ledgers, balances, and history.

---

## 📂 Project Structure

```text
KP/
├── backend/            # Express REST API
│   ├── controller/     # Route logic handlers (Auth, Product, Sales, etc.)
│   ├── model/          # MongoDB Mongoose schemas
│   ├── routes/         # Express routing definitions
│   ├── server.js       # Main server entrypoint
│   └── .env            # Environment configurations (ignored by git)
├── frontend/           # React single-page application
│   ├── src/
│   │   ├── Component/  # Shared layouts, forms, and tables
│   │   ├── Pages/      # Core views (Dashboard, Products, Sales, Ledger)
│   │   ├── main.jsx    # Application entrypoint
│   │   └── App.jsx     # Route router configuration
│   └── vite.config.js  # Vite server proxy and builder configuration
└── products_bulk_upload.xlsx  # Ready-to-use template for bulk stock imports
```

---

## 🛠️ Installation & Setup

### Prerequisites
*   Node.js (v18 or higher)
*   MongoDB Instance (Local or MongoDB Atlas cloud URI)

### 1. Backend Setup
1.  Navigate into the `backend/` directory:
    ```bash
    cd backend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Create a `.env` file in the `backend/` directory and configure the environment variables:
    ```env
    PORT=5000
    MONGO_URI=your_mongodb_connection_string
    JWT_SECRET=your_jwt_secret_key
    JWT_EXPIRES=1d
    ```
4.  Start the backend development server:
    ```bash
    npm run dev
    ```

### 2. Frontend Setup
1.  Navigate into the `frontend/` directory:
    ```bash
    cd ../frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the frontend Vite development server:
    ```bash
    npm run dev
    ```
    *The frontend will run locally on port 3000 (proxied requests for `/api` will be redirected to the backend at port 5000).*

---

## 📊 Bulk Upload Format
To perform bulk product uploads, populate the provided Excel template: `products_bulk_upload.xlsx` in the project root. Make sure it contains these columns:
*   `name` — Product Name
*   `productCode` — Unique Stock Keeping Unit/Code
*   `hsnCode` — HSN Code (tax categories)
*   `category` — Category name
*   `fabric` — Material type
*   `color` — Product color
*   `price` — Price per unit (number)
*   `stock` — Initial quantity (number)
*   `description` — Item details (optional)
