const mongoose = require('mongoose');

const ConstructorSchema = new mongoose.Schema({
    constructorId: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    fullName: String,
    nationality: String,
    nationalityCode: String,
    base: String,
    teamPrincipal: String,
    championships: { type: Number, default: 0 },
    championshipYears: [Number],
    wins: { type: Number, default: 0 },
    poles: { type: Number, default: 0 },
    podiums: { type: Number, default: 0 },
    fastestLaps: { type: Number, default: 0 },
    firstSeason: Number,
    lastSeason: Number,
    isActive: { type: Boolean, default: false },
    bio: String,
    colors: { primary: String, secondary: String },
}, { timestamps: true });

module.exports = mongoose.model('Constructor', ConstructorSchema);
