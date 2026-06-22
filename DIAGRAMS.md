# Mahila Shakti Project - Design Diagrams & Database Architecture

Here are the system design diagrams and database schema for the **Mahila Shakti - Bachat Gat & Women Empowerment Platform**. You can view these diagrams using any Markdown viewer that supports **Mermaid.js** (like GitHub, or VS Code / IntelliJ with a Mermaid plugin).

---

## 1. Use Case Diagram

This diagram shows the actors in the system and the actions they can perform. We use "Admin" and "Member" to represent the distinct roles interacting with the system.

```mermaid
usecaseDiagram
    actor "Member (Women)" as Member
    actor "Admin (Group Leader)" as Admin
    actor "NGO / Govt Officer" as NGO

    package "Mahila Shakti Platform" {
        usecase "Sign Up / Login" as UC1
        usecase "View Dashboard" as UC2
        usecase "View Own Savings & Loans" as UC3
        usecase "Pay Monthly EMI / Savings" as UC4
        usecase "Request Loan" as UC5
        usecase "Enroll & View Courses" as UC6
        usecase "Search Gov Schemes" as UC7
        usecase "Chat in Community" as UC8
        
        usecase "Manage Members" as UC9
        usecase "Approve/Reject Loans" as UC10
        usecase "Track Group Finances" as UC11
        usecase "Post Announcements" as UC12
        
        usecase "View Platform Stats" as UC13
    }

    Member --> UC1
    Member --> UC2
    Member --> UC3
    Member --> UC4
    Member --> UC5
    Member --> UC6
    Member --> UC7
    Member --> UC8

    Admin --> UC1
    Admin --> UC2
    Admin --> UC6
    Admin --> UC7
    Admin --> UC8
    Admin --> UC9
    Admin --> UC10
    Admin --> UC11
    Admin --> UC12

    NGO --> UC1
    NGO --> UC13
```

---

## 2. Entity Relationship Diagram (ERD)

In this diagram, we use a single `USERS` entity to represent everyone (Members, Admins, NGOs), as they share common attributes and authenticate through the same mechanism.

```mermaid
erDiagram
    USERS ||--o{ TRANSACTIONS : makes
    USERS ||--o{ LOAN_REQUESTS : submits
    USERS ||--o{ COURSE_ENROLLMENTS : has
    USERS ||--o{ MESSAGES : sends
    USERS ||--o{ ANNOUNCEMENTS : posts

    USERS {
        int id PK
        string name
        string phone UK
        string email
        string password_hash
        enum role "MEMBER, ADMIN, NGO"
        decimal total_savings
        decimal active_loan
        datetime created_at
    }

    TRANSACTIONS {
        int id PK
        int user_id FK
        decimal amount
        enum type "SAVINGS, EMI, LOAN_DISBURSED"
        datetime date
        enum status "PENDING, COMPLETED, OVERDUE"
    }

    LOAN_REQUESTS {
        int id PK
        int user_id FK
        decimal amount
        string purpose
        enum status "PENDING, APPROVED, REJECTED"
        datetime request_date
        int approved_by FK
    }

    COURSES {
        int id PK
        string title
        string description
        string category
    }

    COURSE_ENROLLMENTS {
        int id PK
        int user_id FK
        int course_id FK
        int progress_percentage
        enum status "NOT_STARTED, IN_PROGRESS, COMPLETED"
    }

    ANNOUNCEMENTS {
        int id PK
        int author_id FK
        string title
        text content
        datetime date
    }

    MESSAGES {
        int id PK
        int sender_id FK
        text content
        datetime timestamp
    }

    SCHEMES {
        int id PK
        string title
        string category
        text description
    }
```

---

## 3. Class Diagram

This diagram outlines the Object-Oriented structure of the backend application. Here, `User` is the base class, and `Member` and `Admin` inherit from it, illustrating the "is-a" relationship while sharing base attributes.

```mermaid
classDiagram
    class User {
        +Integer id
        +String name
        +String phone
        +String email
        +Role role
        +login()
        +register()
        +viewDashboard()
    }

    class Member {
        +Double totalSavings
        +Double activeLoan
        +paySavings(amount)
        +requestLoan(amount, purpose)
        +enrollCourse(courseId)
    }

    class Admin {
        +addMember(Member)
        +approveLoan(loanId)
        +rejectLoan(loanId)
        +postAnnouncement(title, content)
        +viewAllFinances()
    }

    class Transaction {
        +Integer id
        +Double amount
        +TransactionType type
        +Date date
        +processTransaction()
    }

    class LoanRequest {
        +Integer id
        +Double amount
        +String purpose
        +Status status
        +updateStatus(newStatus)
    }

    class Course {
        +Integer id
        +String title
        +String contentUrl
        +getDetails()
    }

    class Community {
        +List~Message~ chatHistory
        +List~Announcement~ notices
        +sendMessage(userId, text)
        +getAnnouncements()
    }

    User <|-- Member
    User <|-- Admin
    Member "1" --> "*" Transaction : initiates
    Member "1" --> "*" LoanRequest : creates
    Member "*" --> "*" Course : enrolls
    Admin "1" --> "*" LoanRequest : reviews
```

---

## 4. Database Design (MySQL / Relational Approach)

Here is the database schema designed for **MySQL**. Note that we use a single `users` table with a `role` column to differentiate between Admins, Members, and NGOs.

### **Table: `users`**
Stores all users (Admins, Members, NGOs).
```sql
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    phone VARCHAR(15) UNIQUE NOT NULL,
    email VARCHAR(100),
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('ADMIN', 'MEMBER', 'NGO') DEFAULT 'MEMBER',
    total_savings DECIMAL(10, 2) DEFAULT 0.00,
    active_loan DECIMAL(10, 2) DEFAULT 0.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### **Table: `transactions`**
Logs all financial activities (savings, loan payments, loan disbursements).
```sql
CREATE TABLE transactions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    type ENUM('SAVINGS', 'EMI', 'LOAN_DISBURSED') NOT NULL,
    status ENUM('PENDING', 'COMPLETED', 'OVERDUE') DEFAULT 'PENDING',
    date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

### **Table: `loan_requests`**
Manages requests for loans made by members.
```sql
CREATE TABLE loan_requests (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    purpose VARCHAR(255) NOT NULL,
    status ENUM('PENDING', 'APPROVED', 'REJECTED') DEFAULT 'PENDING',
    request_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    approved_by INT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (approved_by) REFERENCES users(id) ON DELETE SET NULL
);
```

### **Table: `courses`**
Catalog of available educational courses.
```sql
CREATE TABLE courses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    category VARCHAR(100),
    description TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### **Table: `course_enrollments`**
Tracks member progress in specific courses.
```sql
CREATE TABLE course_enrollments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    course_id INT NOT NULL,
    progress_percentage INT DEFAULT 0,
    status ENUM('NOT_STARTED', 'IN_PROGRESS', 'COMPLETED') DEFAULT 'NOT_STARTED',
    enrolled_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
);
```

### **Table: `announcements`**
Notice board messages posted by Admins.
```sql
CREATE TABLE announcements (
    id INT AUTO_INCREMENT PRIMARY KEY,
    author_id INT NOT NULL,
    title VARCHAR(150) NOT NULL,
    content TEXT NOT NULL,
    date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (author_id) REFERENCES users(id) ON DELETE CASCADE
);
```

### **Table: `messages`**
Group chat messages.
```sql
CREATE TABLE messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    sender_id INT NOT NULL,
    content TEXT NOT NULL,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE CASCADE
);
```

### **Table: `schemes`**
List of government schemes.
```sql
CREATE TABLE schemes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    category VARCHAR(100),
    description TEXT NOT NULL
);
```