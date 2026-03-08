# 🌾 GrainTrust AI

**Secure Agri-FinTech platform** connecting farmers and grain mills with transparent grain trading and financing tools.

**Demo:** [Live Preview](https://graintrust-ai.vercel.app) | **Repo:** [GitHub](https://github.com/yourusername/graintrust-ai)

![GrainTrust AI Dashboard](https://via.placeholder.com/1200x600/4A90E2/FFFFFF?text=GrainTrust+AI+Dashboard)

## 🧠 Problem Solved

| Farmers Struggle | Mills Struggle |
|------------------|---------------|
| Finding fair buyers | Verifying grain sources |
| Accessing financing | Reliable suppliers |
| Price transparency | Quality assurance |

**Solution:** Verified accounts + Role-based dashboards + Secure APIs

## 🏗️ Tech Stack & Architecture

Frontend: React 19 + Vite + Tailwind v4
│ Axios + JWT Interceptors
▼
Backend: Node.js + Express + MongoDB
│ Mongoose + bcrypt + JWT
▼
Database: MongoDB Atlas


**Key Features:** JWT Auth • Role-Based Access • Protected Routes • API Security

## 📁 Project Structure (2 Folders Only)

```
graintrust-ai/
├── frontend/ # React + Vite
│ ├── src/
│ │ ├── components/ (Navbar, ProtectedRoute, RoleRoute)
│ │ ├── context/ (AuthContext)
│ │ ├── pages/ (Login, Register, Dashboards)
│ │ └── services/ (api.js)
│ ├── .env
│ └── package.json
│
└── backend/ # Node + Express
├── config/ (db.js)
├── controllers/ (authController)
├── middleware/ (authMiddleware)
├── models/ (User.js)
├── routes/ (authRoutes)
├── server.js
└── package.json
```


## 🔐 Complete Auth Flow (6 Steps)

1. Register → POST /api/auth/register
↓ bcrypt hash

2. Login → POST /api/auth/login
↓ JWT token generated

3. Store token → localStorage
↓ Axios interceptor adds: Authorization: Bearer <token>

4. ProtectedRoute → Checks auth state
↓ RoleRoute → Redirects by role

5. API calls → All protected endpoints
↓ 401 → Auto redirect to /login

6. Profile → GET /api/auth/profile



## 📡 API Endpoints (All You Need)

| Method | Endpoint | Protected? | Description |
|--------|----------|------------|-------------|
| `POST` | `/api/auth/register` | No | Create user (farmer/mill) |
| `POST` | `/api/auth/login` | No | Get JWT token |
| `GET` | `/api/auth/profile` | ✅ Yes | User profile |

**Register Body:**
```json
{"name":"John Doe","email":"john@email.com","password":"pass123","role":"farmer"}


``` 
git clone <repo-url>
cd graintrust-ai
---
cd backend
npm install
# Copy .env.example → .env
npm run dev  # http://localhost:5000/api
---
cd ../frontend
npm install
# VITE_API_BASE_URL=http://localhost:5000/api
npm run dev  # http://localhost:5173
---
```
Frontend:
├── ProtectedRoute.jsx → Checks login state
└── RoleRoute.jsx → Farmer→/farmer-dashboard | Mill→/mill-dashboard

Backend:
├── authMiddleware.js → JWT verify
└── bcrypt → Password hash (12 rounds)
```

```
✅ Current Features
✅ User Registration/Login

✅ JWT Authentication

✅ Role-Based Dashboards (Farmer/Mill)

✅ Protected API Routes

✅ Axios Interceptors (Auto token + 401 handling)

✅ Global Auth Context

✅ Responsive Tailwind UI

```

## Future Features
```
Phase 2: AI/ML
├── Grain price prediction
├── Farmer credit scoring
└── Quality verification

Phase 3: Payments
├── Flutterwave integration
├── Escrow system
└── Smart contracts
```

## 👨‍💻 Built By
Ademoye Haruna
AI/ML Engineer | Full-Stack Developer
LinkedIn | Portfolio

Tech Demonstrated:

- Modern React 19 + Vite

- Secure Node.js APIs

- MongoDB + Mongoose

- JWT + Role-Based Auth

- Production-grade architecture


## ⭐ Star this repo if you found it useful!
Deployed with: Vercel • MongoDB Atlas • Railway

## 
***

**Just copy this single file** - it's your complete README.md with everything condensed into **one copy-paste** 📋

Perfect for GitHub repos, portfolios, or presentations. Includes flow diagrams, setup instructions, and all key info.

Want me to customize the links, add your GitHub repo URL, or adjust anything specific?


