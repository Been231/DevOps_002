const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config({ path: '../.env' }); // Đọc file .env ở thư mục gốc

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const DB_URL = process.env.DB_URL || 'mongodb://db:27017/clinic_db';

// Kết nối MongoDB
mongoose.connect(DB_URL)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log("❌ DB Connection Error:", err));

// Schema đơn giản
const Patient = mongoose.model('Patient', { name: String, age: Number });

// 3.2 Health Check (Yêu cầu bắt buộc)
app.get('/health', (req, res) => {
    res.status(200).json({ "status": "ok" });
});

// API GET: Lấy danh sách bệnh nhân
app.get('/api/patients', async (req, res) => {
    const patients = await Patient.find();
    res.json(patients);
});

// API POST: Thêm bệnh nhân mới
app.post('/api/patients', async (req, res) => {
    const newPatient = new Patient(req.body);
    await newPatient.save();
    res.json(newPatient);
});

app.listen(PORT, () => console.log(`🚀 Server chạy tại port ${PORT}`));