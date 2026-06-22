-- Database Creation
CREATE DATABASE IF NOT EXISTS mahila_shakti;
USE mahila_shakti;

-- 1. Users Table (Stores Members, Admins, NGOs)
CREATE TABLE IF NOT EXISTS users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    phone VARCHAR(15) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('member', 'admin', 'ngo') DEFAULT 'member',
    join_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Savings Table (Monthly Contributions)
CREATE TABLE IF NOT EXISTS savings (
    savings_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    amount DECIMAL(10, 2) NOT NULL,
    payment_date DATE NOT NULL,
    status ENUM('paid', 'pending', 'overdue') DEFAULT 'pending',
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);

-- 3. Loans Table (Loan tracking)
CREATE TABLE IF NOT EXISTS loans (
    loan_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    principal_amount DECIMAL(10, 2) NOT NULL,
    interest_rate DECIMAL(5, 2) DEFAULT 12.00, -- 12% Yearly
    emi_amount DECIMAL(10, 2) NOT NULL,
    term_months INT NOT NULL,
    purpose VARCHAR(255),
    status ENUM('pending', 'approved', 'rejected', 'completed') DEFAULT 'pending',
    request_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);

-- 4. Announcements Table (Notice Board)
CREATE TABLE IF NOT EXISTS announcements (
    announcement_id INT AUTO_INCREMENT PRIMARY KEY,
    admin_id INT,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (admin_id) REFERENCES users(user_id) ON DELETE SET NULL
);

-- 5. Chat Messages (Community Chat)
CREATE TABLE IF NOT EXISTS messages (
    message_id INT AUTO_INCREMENT PRIMARY KEY,
    sender_id INT,
    content TEXT NOT NULL,
    sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (sender_id) REFERENCES users(user_id) ON DELETE CASCADE
);

-- 6. Schemes Table (Government Schemes)
CREATE TABLE IF NOT EXISTS schemes (
    scheme_id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    category VARCHAR(50),
    link_url VARCHAR(255)
);

-- 7. Courses Table (Education & Skills)
CREATE TABLE IF NOT EXISTS courses (
    course_id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    image_url VARCHAR(255),
    category VARCHAR(50)
);

-- Initial Mock Data for Admin
INSERT INTO users (full_name, phone, email, password, role)
VALUES ('Admin User', '9876543210', 'admin@mahila.com', 'admin123', 'admin');

-- Initial Mock Data for Schemes
INSERT INTO schemes (title, description, category) VALUES
('PM Mudra Yojana', 'Loans up to 10 Lakhs for small businesses.', 'Finance'),
('Beti Bachao Beti Padhao', 'Ensuring protection and education of girls.', 'Education');
