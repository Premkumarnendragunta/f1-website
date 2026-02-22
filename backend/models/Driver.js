const mongoose = require('mongoose');

const DriverSchema = new mongoose.Schema({
  driverId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  firstName: String,
  lastName: String,
  nationality: String,
  nationalityCode: String,
  dateOfBirth: String,
  dateOfDeath: String,
  number: Number,
  abbreviation: String,
  bio: String,
  championships: { type: Number, default: 0 },
  championshipYears: [Number],
  races: { type: Number, default: 0 },
  wins: { type: Number, default: 0 },
  podiums: { type: Number, default: 0 },
  poles: { type: Number, default: 0 },
  fastestLaps: { type: Number, default: 0 },
  careerPoints: { type: Number, default: 0 },
  firstRace: Number,
  lastRace: Number,
  teams: [String],
  image: String,
  isActive: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('Driver', DriverSchema);
