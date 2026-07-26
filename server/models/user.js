const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    dob: { type: Date, required: true }, // Needed for Astrology!
    moodToday: { type: String, default: "Neutral" }, // For Campus Highlights
    referralCode: { type: String, unique: true },
    points: { type: Number, default: 0 }, // For the ₹10 rewards
    isPremium: { type: Boolean, default: false } // For Astrology remedies
});

module.exports = mongoose.model('User', UserSchema);