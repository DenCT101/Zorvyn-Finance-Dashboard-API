# 📊 Zorvyn Finance Dashboard API

> A production-grade, multi-tenant financial data ledger backend featuring strict Role-Based Access Control (RBAC), layered architecture, and high-performance analytics aggregation.

## ✨ Key Features
- **Strict Role-Based Access Control (RBAC):** Hierarchical permissions (`VIEWER`, `ANALYST`, `ADMIN`) natively baked into the routing middleware.
- **Stateless Authentication:** Highly scalable JWT-based security protecting all sensitive data loops.
- **Advanced Data Aggregation:** Native PostgreSQL aggregation pipelines for high-speed dashboard analytics (Totals, Trends, and Balance calculations).
- **Robust Error Handling:** Global, centralized error interception catching standard App Errors and ORM constraint violations.
- **Input Validation:** Strict payload sanitation using Joi schemas to prevent bad data ingestion.

## 🛠 Tech Stack
- **Runtime:** Node.js / Express 5.x
- **Database:** PostgreSQL (via Supabase)
- **ORM:** Prisma v6
- **Security:** JSON Web Tokens (JWT) + Bcryptjs
- **Validation:** Joi

---

## 🚀 Quick Start

### 1. Prerequisites
- Node.js (v18+)
- A PostgreSQL connection string

### 2. Environment Setup
Create a `.env` file in the root directory:
```env
DATABASE_URL="postgres://user:pass@host/db"
DIRECT_URL="postgres://user:pass@host/db"
JWT_SECRET="your_highly_secure_random_string_here"
JWT_EXPIRES_IN="90d"
PORT=3000
```

### 3. Installation & Run
```bash
# Install dependencies
npm install

# Push the database schema
npx prisma db push

# Start the development server
npm run dev
```

---

## 🧪 Executable API Documentation
This repository embraces exceptional Developer Experience (DX) by avoiding clunky Postman setups. 

To explore the entire API lifecycle (Auth -> Role Promotion -> Ledger Creation -> Analytics):
1. Install the free **REST Client** extension in VS Code.
2. Open the [`tests.http`](./tests.http) file.
3. Click the interactive **Send Request** buttons hovering over each endpoint block to execute them directly within the editor.

---

## 📐 Architecture Overview
The application strictly adheres to the Controller-Service Layer architectural pattern to ensure absolute separation of concerns.

```text
src/
├── config/        # Database singletons and environment configs
├── controllers/   # Request destructuring and HTTP response handling
├── middlewares/   # JWT, RBAC guards, and Error interception (Global & Validation)
├── routes/        # Endpoint definitions and middleware mounting
├── services/      # Core business logic and Prisma ORM transactions
├── utils/         # Utility classes (AppError, catchAsync)
└── validators/    # Joi input validation schemas
```
