const express = require('express');
const router = express.Router();
const Constructor = require('../models/Constructor');

router.get('/', async (req, res) => {
    try {
        const constructors = await Constructor.find().sort({ championships: -1, wins: -1 });
        res.json(constructors);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const constructor = await Constructor.findOne({ constructorId: req.params.id });
        if (!constructor) return res.status(404).json({ message: 'Constructor not found' });
        res.json(constructor);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
