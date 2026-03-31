const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config({ path: '../.env' });

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const DB_URL = process.env.DB_URL || 'mongodb://db:27017/mydatabase';

// Kết nối Database
mongoose.connect(DB_URL).then(() => console.log("DB Connected"));

// Schema đơn giản
const Item = mongoose.model('Item', { name: String });

// 3.2 Health Check
app.get('/health', (req, res) => res.json({ "status": "ok" }));

// API GET
app.get('/api/items', async (req, res) => {
    const items = await Item.find();
    res.json(items);
});

// API POST
app.post('/api/items', async (req, res) => {
    const newItem = new Item(req.body);
    await newItem.save();
    res.json(newItem);
});

app.listen(PORT, () => console.log(`Server chạy tại port ${PORT}`));