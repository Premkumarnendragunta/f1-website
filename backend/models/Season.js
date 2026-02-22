const mongoose = require('mongoose');

const RaceResultSchema = new mongoose.Schema({
    position: Number,
    driverId: String,
    driverName: String,
    constructorId: String,
    constructorName: String,
    laps: Number,
    time: String,
    points: Number,
    status: String,
});

const SeasonSchema = new mongoose.Schema({
    year: { type: Number, required: true, unique: true },
    champion: String,
    championId: String,
    constructorChampion: String,
    constructorChampionId: String,
    rounds: { type: Number, default: 0 },
    races: [{
        round: Number,
        name: String,
        circuit: String,
        circuitId: String,
        country: String,
        date: String,
        winner: String,
        winnerId: String,
        constructor: String,
        fastestLap: String,
        laps: Number,
    }],
    driverStandings: [{
        position: Number,
        driverId: String,
        driverName: String,
        nationality: String,
        constructorName: String,
        points: Number,
        wins: Number,
    }],
    constructorStandings: [{
        position: Number,
        constructorId: String,
        constructorName: String,
        nationality: String,
        points: Number,
        wins: Number,
    }],
}, { timestamps: true });

module.exports = mongoose.model('Season', SeasonSchema);
