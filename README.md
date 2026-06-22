# Mahila Shakti - Bachat Gat & Women Empowerment Platform

## Overview
Mahila Shakti is a full-stack responsive web application designed to empower women through Self-Help Groups (Bachat Gats). It facilitates financial tracking, education, skill development, and access to government schemes.

## Features
- **User Roles:** Admin (Group Leader), Member, NGO/Govt Officer.
- **Financial Module:** Savings entry, loan requests, EMI tracking, and dynamic approval/rejection.
- **Education Section:** Digital literacy and skill development courses with enrollment options.
- **Government Schemes:** Dynamic listing and search for relevant schemes.
- **Community:** Notice board for announcements and group messaging chat interface.
- **Dashboard:** Visual overview of savings, loans, and interactive growth charts.
- **Multi-language Support:** Frontend UI toggles between English, Marathi, and Hindi.

## Tech Stack
### Frontend
- **HTML5 & CSS3** (Custom Responsive Design)
- **JavaScript (Vanilla)** (DOM manipulation, Fetch API, Local/Session Storage)
- **Chart.js** (For interactive financial graphs)
- **Font Awesome & Google Fonts (Poppins)**

### Backend
- **Node.js**
- **Express.js** (REST API routing)
- **MySQL2** (Database driver with Promise support)
- **CORS** (Cross-Origin Resource Sharing middleware)

### Database
- **MySQL** (Relational Database Management System)

## Folder Structure
```
MahilaProject/
│
├── backend/
│   ├── db.js                 # MySQL Database Connection Pool
│   ├── server.js             # Node.js + Express API Server
│   └── package.json          # Node.js dependencies
│
├── css/
│   ├── style.css             # Global Styles
│   └── dashboard.css         # Dashboard Specific Styles
│
├── js/
│   └── script.js             # Frontend API integration & UI logic
│
├── index.html                # Landing Page (Multilingual)
├── signup.html               # Registration Page
├── dashboard.html            # Main User/Admin Dashboard
├── finances.html             # Financial Management (Loans & Savings)
├── education.html            # Courses & Enrollments
├── schemes.html              # Government Schemes Listing
├── community.html            # Chat & Announcements
├── members.html              # Group Members Directory
│
├── setup_database.sql        # MySQL Schema Definition
├── sample_data.sql           # Dummy Data for testing
├── DIAGRAMS.md               # System Architecture (ERD, Use Case, Class)
└── README.md                 # Project Documentation
```

## How to Run

### 1. Database Setup
1. Ensure **MySQL Server** is installed and running (via XAMPP, WAMP, or standalone).
2. Open **MySQL Workbench**.
3. Execute the script `setup_database.sql` to create the `mahila_shakti` schema and tables.
4. Execute the script `sample_data.sql` to populate the database with dummy users and data.

### 2. Backend Setup
1. Open a terminal and navigate to the `backend` folder:
   ```bash
   cd D:/SAFIYA2/MahilaProject/backend
   ```
2. Install the necessary Node.js dependencies:
   ```bash
   npm install
   ```
3. Open `backend/db.js` and update the `password` field with your actual MySQL root password.
4. Start the server:
   ```bash
   npm start
   ```
   *(You should see "Server listening on port 3000")*

### 3. Frontend Execution
1. Simply double-click `index.html` to open it in your web browser.
2. The frontend uses the Fetch API to communicate with `http://localhost:3000`.

### Test Accounts (from sample_data.sql)
- **Admin:** `9876543210` / `admin123`
- **Member:** `9876543211` / `member123`

## Future Enhancements
- Implement JWT (JSON Web Tokens) for secure session authentication instead of plain-text passwords.
- Implement Password Hashing (bcrypt) in the Node.js backend.
- Integrate a real SMS/WhatsApp gateway (e.g., Twilio/Fast2SMS) for notifications.
- Convert frontend to a Progressive Web App (PWA) for offline access.
```