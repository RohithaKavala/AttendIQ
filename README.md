# AttendIQ

## AI-Powered Smart Attendance & Academic Risk Intelligence Platform

> **Attendance. Analytics. Action.**

AttendIQ is a modern full-stack attendance management platform designed to simplify attendance tracking and turn attendance data into meaningful academic insights.

The platform combines **QR-based attendance, a modern analytics dashboard, student-focused views, REST APIs, and persistent data storage** into one centralized system.

🌐 **Live Demo:** https://attendiq-ai.netlify.app/

---

##  Overview

Traditional attendance systems often rely on manual registers, spreadsheets, or disconnected tools.

AttendIQ aims to provide a more efficient workflow:

```text
Create Session
      ↓
Generate QR
      ↓
Student Attendance
      ↓
Store Attendance Data
      ↓
Analyze Attendance
      ↓
Identify Academic Risk
      ↓
Take Action
```

The long-term vision is to move attendance management from simply recording presence to providing **actionable academic intelligence**.

---

## ✨ Key Features

### 📱 QR-Based Attendance

AttendIQ uses dynamically generated QR codes to simplify attendance collection.

* Session-based QR generation
* Unique session identifiers
* Digital attendance marking
* Reduced manual data entry
* Fast classroom attendance workflow

---

### 📊 Attendance Dashboard

A centralized dashboard provides a visual overview of attendance information.

Features include:

* Attendance statistics
* Student attendance information
* Dashboard metrics
* Data visualization
* Attendance monitoring

---

### 🎓 Student Portal

The student-focused interface is designed to make attendance information easy to understand.

Students can view relevant attendance information and monitor their attendance status.

---

### 📈 Analytics

AttendIQ provides an analytics-oriented interface for understanding attendance patterns.

The analytics layer is designed to help institutions move beyond raw attendance records and identify meaningful patterns in student participation.

---

### ⚠️ Academic Risk Intelligence

Attendance can be an early indicator of academic disengagement.

AttendIQ is designed with an academic-risk intelligence layer that can be extended to analyze attendance and other academic indicators to identify students who may require attention.

> **The goal is not just to record who was absent — but to understand who may be at risk and why.**

---

### 🎨 Modern UI/UX

The frontend follows a modern SaaS-style design rather than a traditional attendance-management interface.

It includes:

* Responsive layouts
* Modern navigation
* Animated backgrounds
* Glass-style UI components
* Interactive cards
* Dashboard interfaces
* Reusable components
* Clean visual hierarchy

---

## 🏗️ System Architecture

```text
                         ┌──────────────────────┐
                         │      Students        │
                         │      Faculty         │
                         └──────────┬───────────┘
                                    │
                                    ▼
                         ┌──────────────────────┐
                         │   AttendIQ Frontend  │
                         │   React + TypeScript │
                         │        + Vite        │
                         └──────────┬───────────┘
                                    │
                               REST APIs
                                    │
                                    ▼
                         ┌──────────────────────┐
                         │   AttendIQ Backend   │
                         │        FastAPI       │
                         │        Python        │
                         └──────────┬───────────┘
                                    │
                                    ▼
                         ┌──────────────────────┐
                         │       Database       │
                         │        SQLite        │
                         └──────────────────────┘
```

---

## 🛠️ Technology Stack

### Frontend

| Technology       | Purpose                          |
| ---------------- | -------------------------------- |
| React            | UI development                   |
| TypeScript       | Type-safe frontend development   |
| Vite             | Frontend build tooling           |
| Tailwind CSS     | Styling and responsive design    |
| shadcn/ui        | Reusable UI components           |
| React Components | Modular application architecture |

### Backend

| Technology | Purpose             |
| ---------- | ------------------- |
| Python     | Backend development |
| FastAPI    | REST API framework  |
| Uvicorn    | ASGI server         |
| QRCode     | QR code generation  |

### Database

| Technology | Purpose                           |
| ---------- | --------------------------------- |
| SQLite     | Local relational data persistence |

### Development & Deployment

| Tool    | Purpose                 |
| ------- | ----------------------- |
| Git     | Version control         |
| GitHub  | Source-code hosting     |
| VS Code | Development environment |
| Netlify | Frontend deployment     |

---

## 📂 Project Structure

```text
AttendIQ/
│
├── backend/
│   ├── main.py
│   ├── database.py
│   ├── models.py
│   ├── attendiq.db
│   └── attendance_qr.png
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   └── ui/
│   │   ├── hooks/
│   │   ├── lib/
│   │   ├── pages/
│   │   │   ├── Analytics.tsx
│   │   │   ├── Dashboard.tsx
│   │   │   ├── Features.tsx
│   │   │   ├── Landing.tsx
│   │   │   └── Student.tsx
│   │   ├── App.tsx
│   │   ├── App.css
│   │   └── main.tsx
│   │
│   ├── package.json
│   ├── vite.config.ts
│   └── tailwind.config.ts
│
├── docs/
│
├── .gitignore
└── README.md
```

---

## 🔌 Backend API

AttendIQ's backend exposes REST endpoints through FastAPI.

### Health Check

```http
GET /
```

Used to verify that the backend is running.

---

### Generate QR Code

```http
GET /generate-qr
```

Creates a unique attendance session and generates the corresponding QR code.

---

### Mark Attendance

```http
POST /mark-attendance
```

Records a student's attendance.

Example:

```text
/mark-attendance?student_name=Rohitha
```

---

### Get Attendance

```http
GET /attendance-list
```

Returns attendance records from the backend.

Example response:

```json
{
  "attendance": [
    "Rohitha"
  ]
}
```

---

## 🔄 Attendance Workflow

```text
                    Faculty
                       │
                       ▼
              Start Attendance
                   Session
                       │
                       ▼
                Generate QR
                       │
                       ▼
              Student Scans QR
                       │
                       ▼
             Attendance Request
                       │
                       ▼
                 FastAPI API
                       │
                       ▼
                  Database
                       │
                       ▼
              Attendance Records
                       │
                       ▼
              Dashboard & Analytics
```

---

## ⚙️ Running the Project Locally

### Prerequisites

Make sure the following are installed:

* Python 3.x
* Node.js
* npm
* Git

---

### 1. Clone the Repository

```bash
git clone https://github.com/RohithaKavala/AttendIQ.git
```

Navigate into the project:

```bash
cd AttendIQ
```

---

# 🐍 Backend Setup

Navigate to the backend:

```bash
cd backend
```

Install the required Python packages:

```bash
pip install fastapi uvicorn qrcode[pil]
```

Start the FastAPI development server:

```bash
uvicorn main:app --reload
```

The backend will run at:

```text
http://127.0.0.1:8000
```

FastAPI's interactive Swagger documentation is available at:

```text
http://127.0.0.1:8000/docs
```

You can use Swagger UI to test the API endpoints directly from the browser.

---

# ⚛️ Frontend Setup

Open a **new terminal**.

Navigate to the frontend:

```bash
cd AttendIQ/frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Vite will display the local development URL in the terminal.

---

## 🌐 Deployment

### Frontend

The AttendIQ frontend is deployed using Netlify.

**Live Application:**

https://attendiq-ai.netlify.app/

The deployment is connected to the project's GitHub repository, allowing future frontend changes to be deployed through the repository workflow.

### Backend

The FastAPI backend is currently developed and tested locally.

Production backend deployment and frontend-to-production-backend integration are part of the next deployment phase.

---

## 🎯 Real-World Use Cases

### Educational Institutions

Centralize attendance management and reduce manual administrative work.

### Faculty

Generate attendance sessions quickly and monitor attendance patterns.

### Students

Track attendance and understand their current academic standing.

### Academic Administrators

Use attendance data as an additional signal for identifying students who may need support.

---

## 👩‍💻 Author

### Rohitha Kavala

Computer Science & Engineering Student

Building practical software projects across **web development, backend engineering, cloud technologies, and intelligent systems**.

---

## ⭐ Project Highlights

```text
⚡ Full-Stack Architecture
⚛️ React + TypeScript Frontend
🐍 Python + FastAPI Backend
📱 QR-Based Attendance
🗄️ SQLite Database
📊 Analytics Dashboard
🎓 Student-Focused Interface
🎨 Modern SaaS-Style UI
☁️ Cloud-Ready Architecture
🔌 REST API Integration
```

---

## 📄 License

This project is currently developed for educational, demonstration, and portfolio purposes.

---

## ⭐ Support

If you find AttendIQ interesting, consider giving the repository a ⭐ on GitHub.

---

> **AttendIQ — Turning attendance data into academic insight.**
