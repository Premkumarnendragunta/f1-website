const express = require('express');
const router = express.Router();
const Driver = require('../models/Driver');
const Constructor = require('../models/Constructor');
const Season = require('../models/Season');

// GET all-time records and stats
router.get('/records', async (req, res) => {
    try {
        const mostWins = await Driver.findOne().sort({ wins: -1 }).select('name wins nationality');
        const mostChampionships = await Driver.findOne().sort({ championships: -1 }).select('name championships nationality');
        const mostPoles = await Driver.findOne().sort({ poles: -1 }).select('name poles nationality');
        const mostPodiums = await Driver.findOne().sort({ podiums: -1 }).select('name podiums nationality');
        const mostRaces = await Driver.findOne().sort({ races: -1 }).select('name races nationality');
        const mostConstructorWins = await Constructor.findOne().sort({ wins: -1 }).select('name wins nationality');
        const mostConstructorChamps = await Constructor.findOne().sort({ championships: -1 }).select('name championships nationality');
        const totalSeasons = await Season.countDocuments();

        res.json({
            drivers: {
                mostWins,
                mostChampionships,
                mostPoles,
                mostPodiums,
                mostRaces,
            },
            constructors: {
                mostWins: mostConstructorWins,
                mostChampionships: mostConstructorChamps,
            },
            general: {
                totalSeasons,
                firstSeason: 1950,
                currentSeason: new Date().getFullYear(),
            }
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET top N drivers by a stat
router.get('/top-drivers', async (req, res) => {
    try {
        const { stat = 'wins', limit = 10 } = req.query;
        const allowedStats = ['wins', 'championships', 'poles', 'podiums', 'races', 'fastestLaps'];
        if (!allowedStats.includes(stat)) return res.status(400).json({ message: 'Invalid stat' });
        const drivers = await Driver.find().sort({ [stat]: -1 }).limit(parseInt(limit)).select(`name nationality ${stat} championships`);
        res.json(drivers);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
