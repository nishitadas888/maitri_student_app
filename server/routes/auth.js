const express = require('express');
const router = express.Router();
const User = require('../models/User');

// This is the "Signup" Route
router.post('/register', async (req, res) => {
    try {
        const { name, email, password, dob } = req.body;

        // Check if user already exists
        let user = await User.findOne({ email });
        if (user) return res.status(400).json({ msg: "User already exists" });

        // Create a new user
        user = new User({
            name,
            email,
            password, // In a real app, we would encrypt this (we will do that later!)
            dob,
            referralCode: Math.random().toString(36).substring(7) // Generates a random referral code
        });

        await user.save();
        res.status(201).json({ msg: "Student registered successfully!", referralCode: user.referralCode });
        
    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
});

module.exports = router;