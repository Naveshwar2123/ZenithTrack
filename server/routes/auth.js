const express = require('express');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const bcrypt = require('bcryptjs');
const nodemailer = require('nodemailer');
const User = require('../models/User');

const router = express.Router();

// Setup Nodemailer transporter
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRE || '7d'
    });
};

// POST /api/auth/register
router.post('/register', async (req, res) => {
    try {
        const { name, email, password, type } = req.body;

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists with this email' });
        }

        const user = await User.create({ name, email, password, type });
        const token = generateToken(user._id);

        res.status(201).json({
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                type: user.type,
                preferences: user.preferences
            }
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: 'Please provide email and password' });
        }

        const user = await User.findOne({ email }).select('+password');
        if (!user) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const isMatch = await user.matchPassword(password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const token = generateToken(user._id);

        res.json({
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                type: user.type,
                preferences: user.preferences
            }
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// POST /api/auth/forgot-password  — send OTP to user's email
router.post('/forgot-password', async (req, res) => {
    try {
        const { email } = req.body;
        if (!email) {
            return res.status(400).json({ message: 'Please provide your email' });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: 'No account found with this email' });
        }

        // Generate 6-digit OTP
        const otp = crypto.randomInt(100000, 999999).toString();

        // Hash OTP before storing
        const salt = await bcrypt.genSalt(10);
        const hashedOtp = await bcrypt.hash(otp, salt);

        // Save hashed OTP and expiry (5 minutes)
        user.otp = hashedOtp;
        user.otpExpires = new Date(Date.now() + 5 * 60 * 1000);
        await user.save({ validateModifiedOnly: true });

        // Send email
        const mailOptions = {
            from: `"ZenithTrack" <${process.env.EMAIL_USER}>`,
            to: email,
            subject: 'Your ZenithTrack Login OTP',
            html: `
                <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 480px; margin: 0 auto; background: #0c0c0c; border-radius: 16px; overflow: hidden;">
                    <div style="background: linear-gradient(135deg, #FF6B35, #E85D26); padding: 32px; text-align: center;">
                        <h1 style="color: #fff; margin: 0; font-size: 24px;">🚀 ZenithTrack</h1>
                        <p style="color: rgba(255,255,255,0.9); margin: 8px 0 0; font-size: 14px;">Password Recovery</p>
                    </div>
                    <div style="padding: 32px; text-align: center;">
                        <p style="color: #ccc; font-size: 15px; margin: 0 0 24px;">Use this OTP to log in to your account:</p>
                        <div style="background: rgba(255, 107, 53, 0.1); border: 2px dashed #FF6B35; border-radius: 12px; padding: 20px; display: inline-block;">
                            <span style="font-size: 36px; font-weight: 700; letter-spacing: 8px; color: #FF6B35;">${otp}</span>
                        </div>
                        <p style="color: #888; font-size: 13px; margin: 24px 0 0;">This OTP is valid for <strong style="color: #FF6B35;">5 minutes</strong>.</p>
                        <p style="color: #666; font-size: 12px; margin: 16px 0 0;">If you didn't request this, please ignore this email.</p>
                    </div>
                </div>
            `
        };

        await transporter.sendMail(mailOptions);

        res.json({ message: 'OTP sent to your email' });
    } catch (error) {
        console.error('Forgot password error:', error);
        res.status(500).json({ message: 'Failed to send OTP. Please try again.' });
    }
});

// POST /api/auth/verify-otp  — verify OTP and return JWT (passwordless login)
router.post('/verify-otp', async (req, res) => {
    try {
        const { email, otp } = req.body;
        if (!email || !otp) {
            return res.status(400).json({ message: 'Please provide email and OTP' });
        }

        const user = await User.findOne({ email }).select('+otp +otpExpires');
        if (!user) {
            return res.status(404).json({ message: 'No account found with this email' });
        }

        if (!user.otp || !user.otpExpires) {
            return res.status(400).json({ message: 'No OTP was requested. Please request a new OTP.' });
        }

        // Check expiry
        if (user.otpExpires < new Date()) {
            user.otp = undefined;
            user.otpExpires = undefined;
            await user.save({ validateModifiedOnly: true });
            return res.status(400).json({ message: 'OTP has expired. Please request a new one.' });
        }

        // Compare OTP
        const isValid = await bcrypt.compare(otp, user.otp);
        if (!isValid) {
            return res.status(400).json({ message: 'Invalid OTP. Please try again.' });
        }

        // Clear OTP fields
        user.otp = undefined;
        user.otpExpires = undefined;
        await user.save({ validateModifiedOnly: true });

        // Generate JWT and log user in
        const token = generateToken(user._id);

        res.json({
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                type: user.type,
                preferences: user.preferences
            }
        });
    } catch (error) {
        console.error('Verify OTP error:', error);
        res.status(500).json({ message: 'OTP verification failed. Please try again.' });
    }
});

// POST /api/auth/reset-password  — verify OTP and set new password
router.post('/reset-password', async (req, res) => {
    try {
        const { email, otp, newPassword } = req.body;
        if (!email || !otp || !newPassword) {
            return res.status(400).json({ message: 'Please provide email, OTP, and new password' });
        }

        if (newPassword.length < 6) {
            return res.status(400).json({ message: 'Password must be at least 6 characters' });
        }

        const user = await User.findOne({ email }).select('+otp +otpExpires +password');
        if (!user) {
            return res.status(404).json({ message: 'No account found with this email' });
        }

        if (!user.otp || !user.otpExpires) {
            return res.status(400).json({ message: 'No OTP was requested. Please request a new OTP.' });
        }

        if (user.otpExpires < new Date()) {
            user.otp = undefined;
            user.otpExpires = undefined;
            await user.save({ validateModifiedOnly: true });
            return res.status(400).json({ message: 'OTP has expired. Please request a new one.' });
        }

        const isValid = await bcrypt.compare(otp, user.otp);
        if (!isValid) {
            return res.status(400).json({ message: 'Invalid OTP. Please try again.' });
        }

        // Update password and clear OTP
        user.password = newPassword;
        user.otp = undefined;
        user.otpExpires = undefined;
        await user.save();

        res.json({ message: 'Password reset successfully. You can now login with your new password.' });
    } catch (error) {
        console.error('Reset password error:', error);
        res.status(500).json({ message: 'Password reset failed. Please try again.' });
    }
});

// GET /api/auth/me
const { protect } = require('../middleware/auth');
router.get('/me', protect, async (req, res) => {
    res.json({
        user: {
            id: req.user._id,
            name: req.user.name,
            email: req.user.email,
            type: req.user.type,
            preferences: req.user.preferences
        }
    });
});

module.exports = router;

