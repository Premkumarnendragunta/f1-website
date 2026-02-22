require('dotenv').config();
const mongoose = require('mongoose');

const Season = require('./models/Season');
const Driver = require('./models/Driver');
const Constructor = require('./models/Constructor');
const Circuit = require('./models/Circuit');

const seasonsData = require('./data/seasons');
const driversData = require('./data/drivers');
const constructorsData = require('./data/constructors');
const circuitsData = require('./data/circuits');

async function seed() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('✅ MongoDB connected for seeding');

        // Clear existing
        await Season.deleteMany({});
        await Driver.deleteMany({});
        await Constructor.deleteMany({});
        await Circuit.deleteMany({});
        console.log('🗑️  Cleared existing data');

        // Insert seed data
        await Season.insertMany(seasonsData);
        console.log(`✅ Inserted ${seasonsData.length} seasons`);

        await Driver.insertMany(driversData);
        console.log(`✅ Inserted ${driversData.length} drivers`);

        await Constructor.insertMany(constructorsData);
        console.log(`✅ Inserted ${constructorsData.length} constructors`);

        await Circuit.insertMany(circuitsData);
        console.log(`✅ Inserted ${circuitsData.length} circuits`);

        console.log('\n🏁 Database seeded successfully!');
        process.exit(0);
    } catch (err) {
        console.error('❌ Seed error:', err.message);
        process.exit(1);
    }
}

seed();
