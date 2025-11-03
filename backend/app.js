require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// MongoDB Connection (robust)
const rawMongoUrl = process.env.MONGODB_URL || process.env.MONGO_URI || 'mongodb://localhost:27017/hackathon';
// strip surrounding single or double quotes if present in .env
const MONGO_URL = String(rawMongoUrl).replace(/^\s*["']?|["']?\s*$/g, '');

async function connectDB() {
  try {
    // Recommended mongoose settings
    mongoose.set('strictQuery', false);

    await mongoose.connect(MONGO_URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000,
    });

    console.log('MongoDB Connected');
  } catch (err) {
    console.error('MongoDB connection error:', err.message || err);
    // If desired, exit the process so a process manager can restart it
    // process.exit(1);
  }
}

connectDB();

// graceful shutdown
process.on('unhandledRejection', (reason) => {
  console.error('Unhandled Rejection at:', reason);
});
process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
});

// Health Check
app.get('/api/health', (req, res) => res.json({ status: "OK" }));

// Routes Imports
app.use('/api/mood', require('./routes/mood'));
app.use('/api/map', require('./routes/map'));
app.use('/api/help', require('./routes/help'));
app.use('/api/tips', require('./routes/tips'));
app.use('/api/tracker', require('./routes/tracker'));
app.use('/api/symptoms', require('./routes/symptoms'));
app.use('/api/events', require('./routes/events'));
app.use('/api/volunteers', require('./routes/volunteers'));
app.use('/api/stats', require('./routes/stats'));
app.use('/api/voice', require('./routes/voice'));

// Start Server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
