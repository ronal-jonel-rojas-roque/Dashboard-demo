# 📊 Nexa Dashboard

> Modern SaaS analytics dashboard built with React, TypeScript, TailwindCSS and modern frontend architecture.

![Dashboard Preview](./assets/dashboard-preview.gif)

---

# 🚀 Overview

**Nexa Dashboard** is a modern analytics platform interface designed to simulate a real-world SaaS administration panel.

The project focuses on building a scalable frontend architecture with reusable components, responsive layouts and realistic data flows.

It was developed as a frontend engineering project applying production-oriented patterns:

- Modular component architecture
- API data management
- Responsive UI systems
- Interactive data visualization
- User experience improvements

---

# 🛠 Tech Stack

![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-38BDF8?style=for-the-badge&logo=tailwindcss)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite)
![React Query](https://img.shields.io/badge/TanStack_Query-FF4154?style=for-the-badge)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-EF007A?style=for-the-badge)

---

# ✨ Features

## 📊 Dashboard Analytics

- KPI cards:
  - Revenue
  - Users
  - Growth
  - Orders

- Interactive charts using Recharts
- Sales analytics visualization
- Activity timeline
- Dynamic dashboard widgets

---

## 🧩 Component Architecture

Built with reusable and scalable components:


Architecture principles:

- Separation of UI and business logic
- Reusable components
- Strong TypeScript typing
- Feature-based organization

---

# 🌐 Data Management

The dashboard integrates external data sources using:

- Axios for HTTP requests
- TanStack React Query for caching and async states

Implemented states:

- Loading skeletons
- Error handling
- Data transformation
- Optimized fetching

Example APIs:

- Users
- Products
- Orders
- Analytics simulation

---

# 🎨 UI / UX Features

## Responsive Design

Fully responsive interface:

- Desktop dashboard
- Tablet layouts
- Mobile adaptation

---

## Theme System

Includes:

- Dark mode
- Light mode
- Persistent preferences
- CSS variable based theme system

---

## Motion System

Powered by Framer Motion:

- Page transitions
- Stagger animations
- Modal animations
- Hover interactions
- Smooth UI feedback

Animation philosophy:

> Motion should improve usability, not distract from it.

---

# 📈 Data Visualization

Charts implemented with:

- Recharts

Features:

- Sales graphs
- Interactive tooltips
- Responsive charts
- Dynamic datasets

---

# 📋 Advanced UI Components

Implemented reusable components:

- Data tables
- Pagination
- Search filters
- Select filters
- Status badges
- Dropdown actions
- Modals
- Toast notifications

---

# 📤 Export System

Dashboard data can be exported:

- CSV exports
- Excel reports
- Chart image capture

Libraries:

- ExcelJS
- File Saver
- DOM Image Capture

---

# 🧠 Architecture Decisions

## State Management

No global state library was required.

Current approach:

- React state for local UI
- React Query for server state
- Custom hooks for reusable logic


Future scalability:

- Zustand
- Redux Toolkit

---

## Styling Strategy

Using:

- TailwindCSS
- Utility-first approach
- Custom design tokens
- CSS variables

Focus:

- Consistency
- Maintainability
- Fast UI development

---

# 🔮 Future Improvements

Possible production extensions:

- Backend integration with NestJS
- Authentication with JWT
- Role permissions
- Real-time analytics with WebSockets
- Database integration
- Drag & drop dashboard customization
- Advanced reporting system

---

# 📦 Installation

Clone repository:

```bash
git clone https://github.com/ronal-jonel-rojas-roque/Dashboard-demo.git
---
# Install dependencies:
npm install
# Run development server:
npm run dev
# Build production:
npm run build

# 👨‍💻 Author
- Built by Ronal

