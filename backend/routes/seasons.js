const express = require('express');
const router = express.Router();
const Season = require('../models/Season');

// GET all seasons (summary list)
router.get('/', async (req, res) => {
    try {
        const seasons = await Season.find({}, 'year champion constructorChampion rounds').sort({ year: -1 });
        res.json(seasons);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET single season by year
router.get('/:year', async (req, res) => {
    try {
        const season = await Season.findOne({ year: parseInt(req.params.year) });
        if (!season) return res.status(404).json({ message: 'Season not found' });
        res.json(season);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
