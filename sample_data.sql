-- Use the created database
USE mahila_shakti;

-- Insert Sample Users
-- Note: Passwords should be properly hashed in a real application. These are plain text for demonstration.
INSERT INTO users (name, phone, email, password_hash, role) VALUES
('Anita Patil', '9876543211', 'anita@example.com', 'member123', 'MEMBER'),
('Sunita Deshmukh', '9876543212', 'sunita@example.com', 'member123', 'MEMBER'),
('Admin User', '9876543210', 'admin@example.com', 'admin123', 'ADMIN');

-- Insert Sample Courses
INSERT INTO courses (title, category, description) VALUES
('Digital Literacy Basics', 'Technology', 'Learn how to use smartphones, WhatsApp, and digital payments safely.'),
('Tailoring & Stitching', 'Skill Development', 'Master the art of tailoring with our step-by-step video guides.'),
('Financial Management', 'Finance', 'Understand savings, loans, and how to manage household budgets.');

-- Enroll Anita in a course
-- Let's get the user_id for Anita and course_id for Tailoring
SET @anita_id = (SELECT id FROM users WHERE name = 'Anita Patil');
SET @tailoring_course_id = (SELECT id FROM courses WHERE title = 'Tailoring & Stitching');

INSERT INTO course_enrollments (user_id, course_id, progress_percentage, status) VALUES
(@anita_id, @tailoring_course_id, 30, 'IN_PROGRESS');

-- Add a sample transaction for Sunita
SET @sunita_id = (SELECT id FROM users WHERE name = 'Sunita Deshmukh');

INSERT INTO transactions (user_id, amount, type, status) VALUES
(@sunita_id, 500.00, 'SAVINGS', 'COMPLETED');

-- Add a sample loan request for Anita
INSERT INTO loan_requests (user_id, amount, purpose, status) VALUES
(@anita_id, 5000.00, 'Purchase a new sewing machine', 'PENDING');

-- Add a sample announcement from Admin
SET @admin_id = (SELECT id FROM users WHERE name = 'Admin User');

INSERT INTO announcements (author_id, title, content) VALUES
(@admin_id, 'Monthly Meeting Reminder', 'The next monthly meeting will be held this Sunday at 11 AM at the community hall.');

-- Add a sample message
INSERT INTO messages (sender_id, content) VALUES
(@sunita_id, 'Hello everyone, I have paid my monthly savings.');

-- Add a sample scheme
INSERT INTO schemes (title, category, description) VALUES
('Pradhan Mantri Mudra Yojana', 'Financial Aid', 'Loans up to ₹10 Lakhs for non-corporate, non-farm small/micro enterprises.');

-- You can now run SELECT queries to see this data.
-- For example:
-- SELECT * FROM users;
-- SELECT * FROM transactions;