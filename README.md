# Bellcorp Event Management Application

## 📌 Project Description
This is a full stack Event Management Application where users can register, login, view events, create events and book events.

---

## 🚀 Tech Stack

### Frontend
- React JS
- Axios
- CSS

### Backend
- Node JS
- Express JS
- MongoDB (if connected)
- JWT Authentication

---

## ⚙️ Setup Instructions

### 1️⃣ Clone Project
Download project or copy folder.

---

### 2️⃣ Backend Setup

Go to backend folder:
cd backend

Install dependencies:
npm install

Run backend:
node server.js

Backend runs on:
http://localhost:5000

---

### 3️⃣ Frontend Setup

Go to frontend folder:
cd frontend

Install dependencies:
npm install

Run frontend:
npm start

Frontend runs on:
http://localhost:3000

---

## 🔑 API Endpoints

### Authentication
POST /api/auth/register → Register user  
POST /api/auth/login → Login user  

---

### Events
GET /api/events → Get all events  
POST /api/events → Create event  

---

### Bookings
GET /api/bookings/my → Get user bookings  
POST /api/bookings → Create booking  

---

## 🗄️ Database Design

### User Collection
- name
- email
- password

---

### Event Collection
- title
- description
- date

---

### Booking Collection
- userId
- eventId
- bookingDate

---

## ✅ Features
- User Registration
- User Login (JWT Authentication)
- View Events
- Create Events
- Book Events
- View My Bookings

---

## 👨‍💻 Author
Bellcorp Assignment Submission
