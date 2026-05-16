# Smart Leads Dashboard

A premium full-stack CRM dashboard built using the MERN stack with TypeScript, featuring JWT authentication, Role-Based Access Control (RBAC), advanced lead management, filtering, pagination, CSV export, Docker support, and a monochromatic Nothing OS inspired UI.

---

# Live Demo

## Frontend

https://gigflow-smart-leads-dashboard-at1q4g7lk.vercel.app/

## Backend API

https://gigflow-smart-leads-dashboard-ixf0.onrender.com/

---

# Demo Credentials

## Admin Account

Email: [ravi@gmail.com]
Password: 123456

### Admin Permissions

* Full CRM access
* Create/Edit/Delete Leads
* Export CSV
* Manage Users
* Promote Sales Users to Admin

---

## Sales Account

Email: [jeera@gmail.com]
Password: jeera123

### Sales Permissions

* View Leads
* Search & Filter Leads
* Update Lead Status
* Limited CRM Access

---

# Features

## Authentication & Security

* JWT Authentication
* Protected Routes
* Role Based Access Control (RBAC)
* Password Hashing using bcrypt
* Persistent Login State
* Admin & Sales User Roles

---

## Lead Management

* Create Leads
* Edit Leads
* Delete Leads
* Update Lead Status
* View Lead Details
* Search Leads
* Filter Leads
* Sort Leads
* Pagination
* CSV Export

---

## Frontend Features

* React + TypeScript
* TailwindCSS
* React Query
* Zustand State Management
* Responsive Dashboard
* Loading States
* Toast Notifications
* Debounced Search
* Modern SaaS UI
* Monochromatic Nothing OS Inspired Design

---

## Backend Features

* Express + TypeScript
* MongoDB + Mongoose
* Modular Architecture
* REST APIs
* Protected Middleware
* RBAC Middleware
* Pagination APIs
* Filtering APIs
* Dockerized Backend

---

# Tech Stack

## Frontend

* React
* TypeScript
* TailwindCSS
* React Query
* Zustand
* Vite

## Backend

* Node.js
* Express.js
* TypeScript
* MongoDB
* Mongoose
* JWT
* bcryptjs

## DevOps

* Docker
* Docker Compose
* Render
* Vercel

---

# Project Structure

```bash
smart-leads-dashboard/
 ├── client/
 ├── server/
 ├── docker-compose.yml
 ├── README.md
 └── .gitignore
```

---

# Local Setup

## Clone Repository

```bash
git clone https://github.com/CODY-FSAIML/gigflow-smart-leads-dashboard.git
```

---

# Frontend Setup

```bash
cd client
npm install
npm run dev
```

---

# Backend Setup

```bash
cd server
npm install
npm run dev
```

---

# Docker Setup

Run entire project using Docker:

```bash
docker compose up --build
```

---

# Environment Variables

## Backend (.env)

Create:

```bash
server/.env
```

Add:

```env
PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret
CLIENT_URL=http://localhost:5173
```

---

## Frontend (.env)

Create:

```bash
client/.env
```

Add:

```env
VITE_API_URL=http://localhost:5000/api
```

---

# API Routes

## Authentication

### Register

```http
POST /api/auth/register
```

### Login

```http
POST /api/auth/login
```

---

## Leads

### Get Leads

```http
GET /api/leads
```

### Create Lead

```http
POST /api/leads
```

### Update Lead

```http
PUT /api/leads/:id
```

### Delete Lead

```http
DELETE /api/leads/:id
```

---

# Deployment

## Frontend Deployment

* Vercel

## Backend Deployment

* Render

## Database

* MongoDB Atlas

---

# Docker Files

Project includes:

* Frontend Dockerfile
* Backend Dockerfile
* docker-compose.yml

---

# Screenshots

Add screenshots here before submission:

* Landing Page
* Login Page
* Dashboard
* Filters
* Mobile Responsive UI

---

# Assignment Requirements Covered

* JWT Authentication
* RBAC
* CRUD Operations
* Filtering
* Search
* Pagination
* Debounced Search
* CSV Export
* Docker Setup
* Responsive UI
* TypeScript Frontend & Backend
* MongoDB Integration

---

# Author

Ravi

---

