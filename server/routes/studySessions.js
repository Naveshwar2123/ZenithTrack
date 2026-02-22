const express = require('express');
const router = express.Router();
const StudySession = require('../models/StudySession');
const { protect } = require('../middleware/auth');

// GET /api/study-sessions — last 30 days of sessions for the user
router.get('/', protect, async (req, res) => {
    try {
        const sessions = await StudySession.find({ user: req.user.id })
            .sort({ createdAt: -1 })
            .limit(200);
        res.json(sessions);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// POST /api/study-sessions — save a completed session
router.post('/', protect, async (req, res) => {
    const { label, duration, date } = req.body;
    try {
        const session = new StudySession({
            user: req.user.id,
            label: label || 'Study Session',
            duration,
            date
        });
        await session.save();
        res.json(session);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
