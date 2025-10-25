const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
require('dotenv').config();

const app = express();
connectDB();

app.use(cors());
app.use(express.json());

// Auth routes
app.use('/api/auth', require('./routes/authRoutes'));

// Patient routes
app.use('/api/patient', require('./routes/patientRoutes'));

// Medicine routes
app.use('/api/medicine', require('./routes/medicineRoutes'));

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
