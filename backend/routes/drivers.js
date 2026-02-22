const express = require('express');
const router = express.Router();
const Driver = require('../models/Driver');

// GET all drivers (with optional search/filter)
router.get('/', async (req, res) => {
    try {
        const { search, nationality, active } = req.query;
        let query = {};
        if (search) query.name = { $regex: search, $options: 'i' };
        if (nationality) query.nationality = { $regex: nationality, $options: 'i' };
        if (active !== undefined) query.isActive = active === 'true';
        const drivers = await Driver.find(query).sort({ championships: -1, wins: -1 });
        res.json(drivers);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET driver by driverId
router.get('/:id', async (req, res) => {
    try {
        const driver = await Driver.findOne({ driverId: req.params.id });
        if (!driver) return res.status(404).json({ message: 'Driver not found' });
        res.json(driver);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
