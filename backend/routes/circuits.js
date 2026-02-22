const express = require('express');
const router = express.Router();
const Circuit = require('../models/Circuit');

router.get('/', async (req, res) => {
    try {
        const { active } = req.query;
        let query = {};
        if (active !== undefined) query.isActive = active === 'true';
        const circuits = await Circuit.find(query).sort({ firstGrandPrix: 1 });
        res.json(circuits);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const circuit = await Circuit.findOne({ circuitId: req.params.id });
        if (!circuit) return res.status(404).json({ message: 'Circuit not found' });
        res.json(circuit);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
