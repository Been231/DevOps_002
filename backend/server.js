const express = require('express');
const mysql = require('mysql2'); // Cần thư viện mysql2
const cors = require('cors');
require('dotenv').config({ path: '../.env' });

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// Cấu hình kết nối MySQL từ biến môi trường
const db = mysql.createConnection({
    host: process.env.DB_HOST || 'db',
    user: 'root',
    password: 'password',
    database: 'clinic_db'
});

// Kết nối và tự động tạo bảng 'patients'
db.connect(err => {
    if (err) {
        console.error("❌ MySQL Connection Error: " + err.stack);
        return;
    }
    console.log("✅ MySQL Connected as id " + db.threadId);
    
    const createTableQuery = `
        CREATE TABLE IF NOT EXISTS patients (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            age INT NOT NULL
        )`;
    db.query(createTableQuery, (err) => {
        if (err) console.log("❌ Table creation error:", err);
        else console.log("✅ Table 'patients' ready");
    });
});

// 3.2 Health Check
app.get('/health', (req, res) => res.json({ "status": "ok" }));

// API GET: Lấy dữ liệu thực từ MySQL
app.get('/api/patients', (req, res) => {
    db.query('SELECT * FROM patients', (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

// API POST: Lưu dữ liệu thực vào MySQL
app.post('/api/patients', (req, res) => {
    const { name, age } = req.body;
    const query = 'INSERT INTO patients (name, age) VALUES (?, ?)';
    db.query(query, [name, age], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ id: result.insertId, name, age });
    });
});

app.listen(PORT, () => console.log(`🚀 Server chạy tại port ${PORT}`));