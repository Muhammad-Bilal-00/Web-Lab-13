const express = require('express');
const router = express.Router();
const Response = require('../models/Response');
const { protect } = require('../middleware/auth');

// @route   POST /api/survey/submit
// @desc    Submit or update survey responses
// @access  Private
router.post('/submit', protect, async (req, res) => {
    try {
        const { answers } = req.body;

        const response = await Response.findOneAndUpdate(
            { user: req.user._id },
            { answers },
            { new: true, upsert: true }
        );

        res.status(200).json({
            success: true,
            data: response
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// @route   GET /api/survey/me
// @desc    Get current user's survey responses
// @access  Private
router.get('/me', protect, async (req, res) => {
    try {
        const response = await Response.findOne({ user: req.user._id });

        if (!response) {
            return res.status(404).json({ success: false, message: 'No responses found for this user' });
        }

        res.json({
            success: true,
            data: response
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

module.exports = router;
