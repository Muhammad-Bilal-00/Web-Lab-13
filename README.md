# LifePulse - Full-Stack Authentication & Interactive Questionnaire System

LifePulse is a premium, highly interactive full-stack application designed to capture and visualize various aspects of a user's life through a gamified and aesthetic questionnaire.

## 🚀 Key Features
- **Aesthetic Dark Theme**: Premium minimalist design with frosted glass effects.
- **Dynamic Backgrounds**: Animated backgrounds using `css-doodle` (Geometric for Login, Organic for Register).
- **Interactive Questionnaire**: 60 questions across 6 categories with smooth Framer Motion animations and parallax scroll effects.
- **Robust Auth**: JWT-based authentication with protected routes and persistent glass-morphic navigation.
- **Results Visualization**: Animated Radar and Bar charts to visualize category scores using `Recharts`.
- **Responsive & Performance**: Built with React 18, Vite, and optimized Node.js/Express.

## 🛠️ Tech Stack
- **Frontend**: React 18, Vite, Framer Motion, Lucide React, Recharts, Axios, React Router v6.
- **Backend**: Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs.
- **Styling**: Vanilla CSS with Glassmorphism, css-doodle.

---

## 🔧 Installation & Setup

### Prerequisites
- Node.js (v16+)
- MongoDB (Running locally or a URI)

### 1. Clone & Setup
```bash
# In the root 'lifepulse-app' directory
```

### 2. Backend Setup
```bash
cd server
npm install
# Update .env with your MongoDB URI and Secret
npm start
```

### 3. Frontend Setup
```bash
cd client
npm install
npm run dev
```

---

## 📖 API Documentation

### Auth Routes
- `POST /api/auth/register`: Register a new user.
- `POST /api/auth/login`: Login and receive a JWT.

### Survey Routes
- `POST /api/survey/submit`: [Protected] Submit or update questionnaire responses.
- `GET /api/survey/me`: [Protected] Retrieve current user's responses.

---

## 📜 Project Structure
```text
lifepulse-app/
├── client/              # React frontend (Vite)
│   ├── src/
│   │   ├── api/        # Axios configuration
│   │   ├── components/ # Reusable UI components
│   │   ├── context/    # Auth context for global state
│   │   ├── data/       # Survey questions
│   │   ├── pages/      # Main application pages
│   │   └── App.jsx     # Main routes
├── server/              # Node/Express backend
│   ├── config/         # DB connection
│   ├── middleware/     # Auth protection
│   ├── models/         # Mongoose schemas
│   ├── routes/         # API endpoints
│   └── server.js       # Entry point
└── README.md
```

Enjoy your digital pulse check! ✨
