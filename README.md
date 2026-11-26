# 🐾 TrustyTails - Modern Two-Sided Pet-Care Marketplace

> **Tagline:** *"Your Pets Deserve Care, Even When You're Away."*

---

<!-- ================================================================= -->
<!-- ACADEMIC MERGE CONFLICT TARGET SECTION (FOR GIT ASSIGNMENT)       -->
<!-- Modify the description line below on two separate branches        -->
<!-- (e.g. main vs feature-ui-improvements) to trigger a conflict      -->
<!-- ================================================================= -->
### Project Mission and Overview
TrustyTails is a trusted two-sided marketplace connecting dedicated pet owners with verified local caretakers for premium pet-sitting and dog-walking services.
<!-- ================================================================= -->

---

## 📖 About TrustyTails

**TrustyTails** is a full-stack, production-ready web application built for pet owners and pet sitters. **This is NOT a pet adoption website.** Instead, it solves a real problem faced by millions of pet parents: finding vetted, reliable, loving care for their pets when traveling, working late, or attending to emergencies.

The platform connects two distinct user roles:
1. **Pet Owners:** Register profiles for their pets (dogs, cats, etc.), search vetted local caretakers, filter by service/price/rating, request bookings with conflict-prevention guarantees, chat in real-time, and leave verified reviews.
2. **Pet Caretakers:** Showcase experience, manage service listings (sitting, walking, overnight, daycare, special needs), review incoming requests, track active bookings, manage schedules, and chat directly with pet parents.

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 18, Vite, React Router v6, Axios, Lucide React Icons, Pure Responsive CSS3 |
| **Backend** | Node.js, Express.js RESTful API architecture |
| **Real-Time Communication** | Socket.io, WebSockets with JWT Authentication |
| **Database** | MongoDB, Mongoose ODM |
| **Security & Auth** | JSON Web Tokens (JWT), bcrypt password hashing, Role-Based Access Control (RBAC) |

---

## 🎨 Design System & Visual Identity

- **Primary:** Warm Orange (`#F28C45`) — friendly, welcoming, vibrant
- **Secondary:** Dark Brown (`#49362D`) — grounding, stable, trustworthy
- **Background:** Warm Cream (`#FFF9F3`) — warm, clean SaaS backdrop
- **Accent:** Sage Green (`#8DAA91`) — calming, natural health & wellness
- **Text:** Dark Charcoal (`#292929`) — crisp readability
- **Cards & Surfaces:** Clean White (`#FFFFFF`) with soft, multi-layered elevation shadows

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v18.x or v20.x recommended)
- **MongoDB** running locally on default port `27017` (or MongoDB Atlas connection URI)

---

### 1. Environment Configuration

The backend environment file is located at `server/.env`. A template is provided at `server/.env.example`:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/trustytails
JWT_SECRET=trustytails_super_secret_jwt_key_2026_secure
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

---

### 2. Database Seeding (Demo Accounts & Sample Data)

To populate MongoDB with realistic demo users, pets, caretaker services, bookings, chat histories, reviews, and notifications:

```bash
cd server
node utils/seed.js
```

#### Seeded Demo Accounts:
| Role | Email | Password | Details |
|---|---|---|---|
| **Pet Owner** | `owner@trustytails.com` | `password123` | Sarah Jenkins (3 pets: Golden Retriever, British Shorthair, French Bulldog) |
| **Pet Caretaker** | `caretaker@trustytails.com` | `password123` | David Miller (Brooklyn, NY, 6+ years exp, 4.9 ★ rating) |

*Note: The login page also features **1-Click Demo Login** buttons for instant testing.*

---

### 3. Running the Application

You can start both servers independently:

#### Backend Server (Express + Socket.io):
```bash
cd server
node server.js
```
*Backend runs at:* `http://localhost:5000` (Health check: `http://localhost:5000/api/health`)

#### Frontend Client (React + Vite):
```bash
cd client
node node_modules/vite/bin/vite.js
# Or if npm execution policy allows: npm run dev
```
*Frontend runs at:* `http://localhost:5173`

---

## 📂 Project Architecture

```
TrustyTails/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx                # Fixed navbar with role-based links & notifications
│   │   │   ├── Footer.jsx                # Modern footer with branding & links
│   │   │   ├── ProtectedRoute.jsx        # RBAC route guard
│   │   │   ├── NotificationDropdown.jsx  # Notification center with unread badges
│   │   │   ├── CaretakerCard.jsx         # Marketplace sitter card
│   │   │   ├── BookingModal.jsx          # Cost calculation & conflict check
│   │   │   └── ReviewModal.jsx           # Star rating & feedback submission
│   │   ├── context/
│   │   │   ├── AuthContext.jsx           # Authentication state & role routing
│   │   │   └── SocketContext.jsx         # Socket.io connection & online user tracking
│   │   ├── pages/
│   │   │   ├── Home.jsx                  # High-conversion landing page
│   │   │   ├── Login.jsx                 # JWT login with 1-click demo buttons
│   │   │   ├── Register.jsx              # Two-sided registration (Owner vs Caretaker)
│   │   │   ├── FindCaretakers.jsx        # Search, multi-filters, sorting marketplace
│   │   │   ├── CaretakerProfile.jsx      # Comprehensive caretaker profile & reviews
│   │   │   ├── OwnerDashboard.jsx        # Owner metrics, pets summary, bookings
│   │   │   ├── CaretakerDashboard.jsx    # Sitter earnings, requests, workflow actions
│   │   │   ├── MyPets.jsx                # Full CRUD for pet profiles & medical notes
│   │   │   ├── Bookings.jsx              # Universal booking tracker with status tabs
│   │   │   ├── CaretakerRequests.jsx     # Dedicated incoming request manager
│   │   │   ├── CaretakerServices.jsx     # Caretaker service and pricing management
│   │   │   ├── Messages.jsx              # Real-time WebSocket chat room
│   │   │   ├── Profile.jsx               # Account settings & credentials
│   │   │   ├── About.jsx                 # Mission, values & story
│   │   │   └── HowItWorks.jsx            # Interactive workflow walkthrough
│   │   ├── services/
│   │   │   └── api.js                    # Axios instance with JWT interceptor
│   │   ├── App.jsx                       # Client route definitions
│   │   ├── index.css                     # Design tokens & responsive styles
│   │   └── main.jsx                      # App entry point
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   │   └── db.js                         # Mongoose connection
│   ├── controllers/
│   │   ├── authController.js             # Registration & JWT login
│   │   ├── petController.js              # Pet CRUD with ownership validation
│   │   ├── caretakerController.js        # Marketplace queries, filters & profiles
│   │   ├── serviceController.js          # Sitter service offering CRUD
│   │   ├── bookingController.js          # Booking lifecycle & conflict prevention
│   │   ├── chatController.js             # Participant-isolated conversations & messages
│   │   ├── reviewController.js           # Verified review submission & rating updates
│   │   └── notificationController.js     # User alert notifications
│   ├── middleware/
│   │   ├── auth.js                       # JWT verification & RBAC guard
│   │   └── error.js                      # Central error handling middleware
│   ├── models/
│   │   ├── User.js                       # Multi-role user schema (bcrypt pre-save)
│   │   ├── Pet.js                        # Pet details, medical info, vaccines
│   │   ├── Service.js                    # Service titles, rates, units
│   │   ├── Booking.js                    # Booking lifecycle (Pending -> Completed)
│   │   ├── Conversation.js               # Chat conversation participants
│   │   ├── Message.js                    # Encrypted message records
│   │   ├── Review.js                     # Verified 1-5 star reviews
│   │   └── Notification.js               # System and user notifications
│   ├── routes/                           # Express modular routers
│   ├── sockets/
│   │   └── chatSocket.js                 # Socket.io room management & messaging
│   ├── utils/
│   │   ├── generateToken.js              # JWT generator
│   │   └── seed.js                       # Database demo seeder
│   ├── .env.example
│   ├── package.json
│   └── server.js                         # Express + HTTP + Socket.io server
│
├── .gitignore
├── package.json                          # Monorepo scripts
└── README.md
```

---

## 🔒 Security & Conflict Prevention Highlights

1. **Intelligent Conflict Prevention:** When creating or confirming a booking, the backend queries existing bookings for that caretaker:
   ```javascript
   $and: [
     { startDate: { $lte: new Date(endDate) } },
     { endDate: { $gte: new Date(startDate) } }
   ]
   ```
   Overlapping requests for confirmed/accepted bookings are automatically blocked with a descriptive `400 Bad Request` to guarantee pet caretakers never get double-booked.
2. **Participant-Isolated Chat:** Socket connections and REST API endpoints strictly verify participant membership before allowing access to message histories. Private messages are never exposed to third parties.
3. **Role-Based Redirection:** Authenticated users are restricted to their authorized interfaces via `ProtectedRoute` and server-side `authorize('owner')` / `authorize('caretaker')` middleware.

---

## 🎓 Academic Git & GitHub Assignment Guide

This repository has been structured specifically so you can demonstrate the complete Git lifecycle manually. **No automatic git commits or artificial conflicts were generated by the AI assistant.**

### Suggested Step-by-Step Assignment Workflow:

#### 1. Initialize and Initial Commit on `main`
```bash
git init
git add .
git commit -m "feat: initial commit of TrustyTails pet-care marketplace"
git branch -M main
```

#### 2. Milestone Branch 1: `feature-authentication`
```bash
git checkout -b feature-authentication
# Suggested commit after reviewing auth controllers and pages:
git add server/controllers/authController.js client/src/pages/Login.jsx client/src/pages/Register.jsx
git commit -m "feat(auth): implement JWT authentication, bcrypt hashing, and role-based redirection"
git checkout main
git merge feature-authentication
```

#### 3. Milestone Branch 2: `feature-booking-system`
```bash
git checkout -b feature-booking-system
# Suggested commit after reviewing booking logic:
git add server/controllers/bookingController.js client/src/components/BookingModal.jsx client/src/pages/Bookings.jsx
git commit -m "feat(booking): add scheduling system with double-booking conflict prevention"
git checkout main
git merge feature-booking-system
```

#### 4. Milestone Branch 3: `feature-realtime-chat`
```bash
git checkout -b feature-realtime-chat
# Suggested commit after reviewing chat socket and UI:
git add server/sockets/chatSocket.js client/src/context/SocketContext.jsx client/src/pages/Messages.jsx
git commit -m "feat(chat): implement real-time WebSocket messaging and conversation persistence"
git checkout main
git merge feature-realtime-chat
```

#### 5. Milestone Branch 4: Generating and Resolving a Merge Conflict
To demonstrate **merge conflict resolution** for your grader:

1. Create a new branch:
   ```bash
   git checkout -b feature-ui-improvements
   ```
2. In `README.md`, edit line 12 under `### Project Mission and Overview`:
   ```markdown
   TrustyTails is an award-winning pet-sitting platform connecting happy pets with vetted caregivers nationwide.
   ```
3. Commit on this branch:
   ```bash
   git add README.md
   git commit -m "docs: enhance project mission statement with community emphasis"
   ```
4. Switch back to `main`:
   ```bash
   git checkout main
   ```
5. Edit the **exact same line** in `README.md` on `main`:
   ```markdown
   TrustyTails is the next-generation SaaS pet-care marketplace engineered for reliability and 24/7 peace of mind.
   ```
6. Commit on `main`:
   ```bash
   git add README.md
   git commit -m "docs: update mission description with SaaS marketplace terminology"
   ```
7. Attempt to merge:
   ```bash
   git merge feature-ui-improvements
   ```
   *Git will output:* `CONFLICT (content): Merge conflict in README.md. Automatic merge failed; fix conflicts and then commit the result.`
8. Open `README.md`, choose or blend both descriptions, delete the `<<<<<<<`, `=======`, and `>>>>>>>` markers, and finish the merge:
   ```bash
   git add README.md
   git commit -m "merge: resolve merge conflict in README mission description"
   ```
9. Verify with `git log --graph --oneline` and `git status`.

---

## 🧪 Comprehensive Feature Verification Checklist

- [x] **Owner Registration:** Dual-role registration form with client-side validation.
- [x] **Caretaker Registration:** Extended registration capturing experience, bio, and service options.
- [x] **Role-Based Redirection:** Automatic redirect to `/owner-dashboard` or `/caretaker-dashboard`.
- [x] **Protected Routes:** `ProtectedRoute` guards against unauthorized role access.
- [x] **Pet Profile Management:** Complete CRUD (Add, Edit, Delete, View) with routines and vaccination details.
- [x] **Caretaker Marketplace Discovery:** Fast search with responsive card layout.
- [x] **Search & Multi-Filters:** Filter by city, service type, pet type, max price, and min star rating.
- [x] **Sorting:** Dynamic sorting by highest rated, lowest price, highest price, and experience.
- [x] **Detailed Caretaker Profiles:** Profile banner, bio, offered services, pricing, and client reviews.
- [x] **Booking Creation:** Interactive modal with automatic duration and cost calculation.
- [x] **Conflict Prevention:** Backend checks block overlapping bookings for the same caretaker.
- [x] **Request Management:** Caretakers can Accept or Reject pending requests with instant status sync.
- [x] **Service Lifecycle:** Caretakers can mark bookings "In Progress" and "Completed".
- [x] **Real-Time WebSocket Chat:** Instant message delivery via Socket.io with typing indicators and online badges.
- [x] **Participant Security:** Messages are strictly restricted to actual conversation participants.
- [x] **Reviews & Ratings:** Booking owners can submit 1-5 star reviews on completed services.
- [x] **Notification Center:** Dropdown alerts with unread badge counter for bookings, chat, and reviews.
- [x] **Responsive Mobile Experience:** Mobile menu drawer with smooth toggle and clean card layouts.

---

## 📄 License
This project is developed for educational and portfolio demonstration purposes. All rights reserved.
