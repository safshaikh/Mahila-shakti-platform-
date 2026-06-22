const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
const port = 3000;

// Middleware
app.use(cors());
app.use(express.json()); // Parse JSON request bodies

// Start server
app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
});

// ==========================================
// API ENDPOINTS
// ==========================================

// 1. GET ALL USERS (For Member Management)
app.get('/api/users', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM users');

        // Ensure decimal values are sent as numbers, not strings (MySQL2 driver quirk)
        const formattedRows = rows.map(user => ({
            ...user,
            total_savings: parseFloat(user.total_savings) || 0,
            active_loan: parseFloat(user.active_loan) || 0
        }));

        res.json(formattedRows);
    } catch (err) {
        console.error('GET /api/users error:', err);
        res.status(500).json({ error: 'Internal Server Error fetching users' });
    }
});

// 2. CREATE NEW USER (For Sign Up or Admin Adding Member)
app.post('/api/users', async (req, res) => {
    const { name, phone, email, password_hash, role, total_savings } = req.body;

    // Default savings to 0 if not provided
    const savings = total_savings || 0.00;

    try {
        const [result] = await db.query(
            'INSERT INTO users (name, phone, email, password_hash, role, total_savings) VALUES (?, ?, ?, ?, ?, ?)',
            [name, phone, email, password_hash, role, savings]
        );
        res.json({ id: result.insertId, message: 'User added successfully' });
    } catch (err) {
        console.error('POST /api/users error:', err);
        if (err.code === 'ER_DUP_ENTRY') {
            res.status(400).json({ error: 'Phone number already exists.' });
        } else {
            res.status(500).json({ error: 'Internal Server Error adding user' });
        }
    }
});

// 3. LOGIN USER
app.post('/api/login', async (req, res) => {
    const { loginId, password } = req.body;
    try {
        const [rows] = await db.query('SELECT * FROM users WHERE phone = ? OR email = ?', [loginId, loginId]);
        
        if (rows.length === 0) {
            return res.status(401).json({ error: 'User not found' });
        }

        const user = rows[0];

        if (password === user.password_hash) {
            // Format decimals before sending
            const formattedUser = {
                ...user,
                total_savings: parseFloat(user.total_savings) || 0,
                active_loan: parseFloat(user.active_loan) || 0
            };
            res.json({ message: 'Login successful', user: formattedUser });
        } else {
            res.status(401).json({ error: 'Invalid password' });
        }
    } catch (err) {
        console.error('POST /api/login error:', err);
        res.status(500).json({ error: 'Internal Server Error during login' });
    }
});

// 4. GET ALL LOAN REQUESTS
app.get('/api/loan-requests', async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT lr.*, u.name as user_name 
            FROM loan_requests lr
            JOIN users u ON lr.user_id = u.id
            ORDER BY lr.request_date DESC
        `);
        res.json(rows);
    } catch (err) {
        console.error('GET /api/loan-requests error:', err);
        res.status(500).json({ error: 'Internal Server Error fetching loan requests' });
    }
});

// 5. SUBMIT A LOAN REQUEST
app.post('/api/loan-requests', async (req, res) => {
    const { user_id, amount, purpose } = req.body;
    try {
        const [result] = await db.query(
            'INSERT INTO loan_requests (user_id, amount, purpose, status) VALUES (?, ?, ?, ?)',
            [user_id, amount, purpose, 'PENDING']
        );
        res.json({ id: result.insertId, message: 'Loan request submitted successfully' });
    } catch (err) {
        console.error('POST /api/loan-requests error:', err);
        res.status(500).json({ error: 'Internal Server Error submitting loan request' });
    }
});

// 6. APPROVE/REJECT A LOAN REQUEST
app.put('/api/loan-requests/:id', async (req, res) => {
    const { id } = req.params;
    const { status, approved_by } = req.body; // status can be 'APPROVED' or 'REJECTED'

    if (!['APPROVED', 'REJECTED'].includes(status)) {
        return res.status(400).json({ error: 'Invalid status provided.' });
    }

    try {
        const [result] = await db.query(
            'UPDATE loan_requests SET status = ?, approved_by = ? WHERE id = ?',
            [status, approved_by, id]
        );
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Loan request not found.' });
        }
        res.json({ message: `Loan request ${status.toLowerCase()} successfully.` });
    } catch (err) {
        console.error('PUT /api/loan-requests/:id error:', err);
        res.status(500).json({ error: 'Internal Server Error updating loan status' });
    }
});