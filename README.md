# MAMS — Military Asset Management System

An **enterprise-grade, full-stack platform** for tracking critical military assets (vehicles, weapons, ammunition) across multiple military bases. MAMS delivers real-time inventory visibility, atomic cross-base transfers, strict audit trails, and granular Role-Based Access Control (RBAC).

> **Live Demo:** _[Add your Vercel link after deployment]_  
> **API Base URL:** _[Add your Render link after deployment]_

---

## Key Features

- **End-to-End Asset Visibility** — Real-time calculation of Opening Balance, Net Movement, Assignments, Expenditures, and Closing Balance.
- **Atomic Cross-Base Transfers** — PostgreSQL transactions (`BEGIN ... COMMIT / ROLLBACK`) guarantee zero phantom stock movements.
- **Granular RBAC** — Admins get global control, Base Commanders are auto-scoped to their own base, Logistics Officers manage stock movements.
- **Centralized Audit Trail** — Every mutation (purchase, transfer, assignment, expenditure) is automatically logged.
- **Secure Authentication** — JWT-based sessions with bcrypt-hashed passwords.
- **Interactive Dashboard** — Filterable metrics (Base / Equipment Type) with a clickable Net Movement breakdown modal.

---

## Core Inventory Mathematical Model

```text
Closing Balance = Opening Balance + Net Movement − Assigned − Expended
Net Movement    = Purchases + Transfers In − Transfers Out
```

Balances are computed **dynamically via SQL CTE aggregations** — no duplicated "current stock" columns, eliminating synchronization errors.

---

## Tech Stack

| Layer      | Technology |
|------------|------------|
| Frontend   | React (Vite), React Router, Axios, Lucide Icons, Tailwind / Custom CSS |
| Backend    | Node.js, Express (ES Modules) |
| Database   | PostgreSQL (Neon) via `pg` (node-postgres) |
| Security   | JWT (jsonwebtoken), bcrypt, Helmet, CORS |
| Tooling    | Nodemon, pgAdmin / Neon SQL Editor, Postman |

---

## Project Structure

```text
military-asset-management/
├── backend/
│   ├── config/db.js               # PostgreSQL connection pool
│   ├── controllers/               # auth, assets, purchases, transfers, assignments
│   ├── middlewares/               # authMiddleware, rbacMiddleware, loggerMiddleware
│   ├── routes/                    # Express routers
│   ├── schema.sql                 # Database DDL
│   ├── seed.js                    # Demo data seeder
│   ├── server.js                  # App entry point
│   └── .env                       # (not committed)
├── frontend/
│   ├── src/
│   │   ├── components/            # Sidebar, StatCard, NetMoveModal
│   │   ├── context/AuthContext.jsx
│   │   ├── pages/                 # Login, Dashboard, Purchases, Transfers, Assignments
│   │   ├── services/api.js        # Axios instance + interceptors
│   │   ├── App.jsx / main.jsx
│   │   └── index.css              # Full design system
│   └── .env                       # (not committed)
├── .gitignore
└── README.md
```

---

## Getting Started (Local Setup)

### Prerequisites
- Node.js v18+
- PostgreSQL (local) **or** a free [Neon](https://neon.tech) cloud database

### 1. Database
1. Create a database (e.g., `mams_db`).
2. Run `backend/schema.sql` in pgAdmin / Neon SQL Editor to create all tables.

### 2. Backend
```bash
cd backend
npm install
# Create .env (see Environment Variables below)
npm run seed     # Creates test users + demo data
npm run dev      # Runs on http://localhost:5000
```

### 3. Frontend
```bash
cd frontend
npm install
npm run dev      # Runs on http://localhost:5173
```

---

## Environment Variables

**`backend/.env`**
```env
PORT=5000
DATABASE_URL=postgresql://<user>:<password>@<host>/<dbname>?sslmode=require
JWT_SECRET=your_super_secret_key
```

**`frontend/.env`**
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

>  `.env` files are excluded via `.gitignore` — **never commit secrets**.

---

##  Test Accounts

| Username    | Password      | Role              | Scope |
|-------------|---------------|-------------------|-------|
| `admin`     | `password123` | ADMIN             | Global |
| `cmd_alpha` | `password123` | BASE_COMMANDER    | Alpha Base only |
| `logistics` | `password123` | LOGISTICS_OFFICER | Movements only |

---

##  RBAC Authorization Matrix

| Endpoint | ADMIN | BASE_COMMANDER | LOGISTICS_OFFICER |
|----------|:-----:|:--------------:|:-----------------:|
| `GET /api/assets/metrics` | ✔ Global | ✔ Own base (forced) | ✔ Global |
| `POST /api/purchases` | ✔ | ✖ | ✔ |
| `POST /api/transfers` | ✔ | ✖ | ✔ |
| `POST /api/assignments` | ✔ | ✔ | ✖ |
| `GET` history endpoints | ✔ | ✔ Own base | ✔ |

*Base scoping is enforced server-side (`enforceBaseScope`), so tampered frontend requests cannot leak cross-base data.*

---

##  API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Authenticate & receive JWT |
| GET  | `/api/health` | Service health check |
| GET  | `/api/assets/metrics` | Dashboard aggregates |
| GET  | `/api/assets/bases` | List bases |
| GET  | `/api/assets/equipment` | List equipment types |
| POST/GET | `/api/purchases` | Create / list purchases |
| POST/GET | `/api/transfers` | Atomic transfer / list movements |
| POST/GET | `/api/assignments` | Assign assets / list |
| GET  | `/api/assignments/expenditures` | List expenditures |

---

##  Database Schema (ER Overview)

`bases` • `users` • `equipment_types` • `purchases` • `transfers` • `assignments` • `expenditures` • `audit_logs`

All transactional tables enforce `CHECK (quantity > 0)` and foreign-key integrity; high-query fields are indexed for aggregation performance.

---

## 🌐 Deployment

- **Backend:** Render / Railway → set `DATABASE_URL`, `JWT_SECRET`, `PORT`.
- **Frontend:** Vercel / Netlify → set `VITE_API_BASE_URL` to the live API URL.
- **Database:** Neon / Supabase managed Postgres.

---

## Screenshots

<!-- Replace with your screenshots after testing -->
| Login | Dashboard |
|:-----:|:---------:|
| _[login.png]_ | _[dashboard.png]_ |

---

## Submission Artifacts

- [x] Source code (this repository)
- [ ] Database schema (`backend/schema.sql`)
- [ ] Video walkthrough (3–5 min)
- [ ] Documentation PDF
- [ ] Live hosted links

---

**Developed by:** _[Your Name]_  
**Course / Assignment:** _[Your Course Name]_