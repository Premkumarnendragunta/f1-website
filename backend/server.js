require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/seasons', require('./routes/seasons'));
app.use('/api/drivers', require('./routes/drivers'));
app.use('/api/constructors', require('./routes/constructors'));
app.use('/api/circuits', require('./routes/circuits'));
app.use('/api/stats', require('./routes/stats'));
app.use('/api/images', require('./routes/images'));

// Health check
app.get('/api/health', (req, res) => res.json({ status: 'ok', message: 'F1 API running' }));

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('✅ MongoDB connected');
        app.listen(PORT, () => console.log(`🏎️  F1 API server running on port ${PORT}`));
    })
    .catch(err => {
        console.error('❌ MongoDB connection error:', err.message);
        process.exit(1);
    });
