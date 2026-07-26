const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const authRoutes = require('./routes/auth');
const wellnessRoutes = require('./routes/wellness');

// 1. Load the secret variables
dotenv.config();

const app = express();

// 2. Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true
})); 
app.use(express.json()); 

// 3. DATABASE CONNECTION (This was missing!)
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Connected to MongoDB Atlas!'))
  .catch((err) => console.error('❌ MongoDB Connection Error:', err));

// 4. Routes
app.use('/api/auth', authRoutes);
app.use('/api/wellness', wellnessRoutes);

// 5. The "Welcome" Route
app.get('/', (req, res) => {
    res.send("Welcome to Maitri Backend! The comfort space for students is being built.");
});

// 6. Start the Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`✅ Server is running on port ${PORT}`);
    console.log(`👉 Visit http://localhost:${PORT} to see it in action!`);
});