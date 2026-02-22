const mongoose = require('mongoose');

const CircuitSchema = new mongoose.Schema({
    circuitId: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    shortName: String,
    country: String,
    countryCode: String,
    city: String,
    length: Number, // km
    laps: Number,
    lapRecord: String,
    lapRecordDriver: String,
    lapRecordYear: Number,
    firstGrandPrix: Number,
    lastGrandPrix: Number,
    isActive: { type: Boolean, default: true },
    description: String,
    corners: Number,
    drsZones: Number,
    lat: Number,
    lng: Number,
}, { timestamps: true });

module.exports = mongoose.model('Circuit', CircuitSchema);
