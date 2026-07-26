// const express = require('express');
// const router = express.Router();

// router.get('/daily-tip', (req, res) => {
//     const moods = ["Overwhelmed", "Bored", "Social", "Stressed"];
//     const randomMood = moods[Math.floor(Math.random() * moods.length)];
    
//     // Simple logic for GU spots
//     let suggestion = "";
//     if (randomMood === "Overwhelmed") suggestion = "Take a walk by the Brahmaputra near the GU residency.";
//     if (randomMood === "Social") suggestion = "Head over to the AT Hall Canteen for a tea debate.";
    
//     res.json({
//         mood: randomMood,
//         suggestion: suggestion,
//         luckyColor: "Blue",
//         luckyNumber: 7
//     });
// });

// module.exports = router;

const express = require('express');
const router = express.Router();

// This gives students a GU tip based on their mood
router.get('/daily-tip', (req, res) => {
    const moods = ["Overwhelmed", "Social", "Stressed", "Bored"];
    const randomMood = moods[Math.floor(Math.random() * moods.length)];
    
    let suggestion = "";
    if (randomMood === "Overwhelmed") suggestion = "Peace out near the Brahmaputra bank behind the GU hostels.";
    if (randomMood === "Social") suggestion = "The AT Hall Canteen is buzzing right now. Go grab a tea!";
    if (randomMood === "Stressed") suggestion = "Check out the library garden for 10 minutes of silence.";
    if (randomMood === "Bored") suggestion = "Take a walk to the Arts Building and see if there are any flyers for events.";
    
    res.json({
        mood: randomMood,
        suggestion: suggestion,
        luckyColor: "Emerald Green",
        luckyNumber: 11
    });
});

module.exports = router;