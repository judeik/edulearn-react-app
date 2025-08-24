# EduLearn-React 🚀

[![React](https://img.shields.io/badge/React-17.0.2-blue?logo=react)](https://reactjs.org/)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

**EduLearn** is an interactive online learning platform built with **React**. Explore courses, join community forums, track your progress, and engage with other learners—all in one seamless platform.

---

## 🔥 Features

- **Interactive Courses** – Browse and enroll in a variety of curated learning paths.
- **Community Forums** – Connect with instructors and other learners.
- **Track Progress** – Monitor your achievements and growth.
- **Responsive Design** – Fully mobile-friendly and accessible.
- **Flash Messages** – Informative notifications for user actions.
- **Reusable Components** – Modular React components for scalability.

---

## 🛠 Tech Stack

- **Frontend:** React, React Router, JSX  
- **Styling:** CSS Variables, Modular Components (`components.css`, `Navbar.css`)  
- **State Management:** React Context API (Flash Messages)  
- **Build Tool:** Vite  

---

## 📦 Getting Started

1. **Clone the repository**

```bash
git clone https://github.com/<your-username>/edulearn-react.git
cd edulearn-react
```

---

```bash
src/
├── assets/                  # images, icons, fonts
├── components/              # reusable UI components
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── FlashMessage.jsx
│   ├── Hero.jsx
│   ├── CourseCard.jsx
│   ├── Testimonials.jsx
│   └── Forum/
│       ├── ForumThread.jsx
│       └── ForumPost.jsx
├── pages/                   # route pages
│   ├── Home.jsx
│   ├── Courses.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── Forum.jsx
│   └── Dashboard/
│       ├── StudentDashboard.jsx
│       ├── InstructorDashboard.jsx
│       └── AdminDashboard.jsx
├── context/                 # React context for auth, flash messages, etc.
│   ├── AuthContext.jsx
│   └── FlashContext.jsx
├── routes/                  # protected route components
│   └── ProtectedRoute.jsx
├── services/                # API calls (mock & real)
│   ├── api.js
│   └── mockApi.js
├── styles/                  # global styles (main.css)
├── App.jsx
└── main.jsx
```

---
