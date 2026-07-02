const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const LoginAttempt = require('../models/LoginAttempt');


function normalizeEmail(email) {
    return typeof email === 'string' ? email.toLowerCase().trim() : '';
}

exports.register = async (req, res) => {
    try {
        const { name, email, password } = req.body || {};

        const normalizedEmail = normalizeEmail(email);

        if (!normalizedEmail) {
            return res.status(400).json({ success: false, message: 'Email is required' });
        }

        if (typeof password !== 'string' || password.length < 6) {
            return res.status(400).json({ success: false, message: 'Password must be at least 6 characters' });
        }

        const normalizedName = typeof name === 'string' ? name.trim() : '';

        const existing = await User.findOne({ email: normalizedEmail });
        if (existing) {
            return res.status(409).json({ success: false, message: 'User already exists' });
        }

        const hashed = await bcrypt.hash(password, 10);

        const user = await User.create({
            name: normalizedName,
            email: normalizedEmail,
            password: hashed,
            loginTime: new Date(),
        });

        return res.status(201).json({
            success: true,
            userId: user._id.toString(),
        });
    } catch (err) {
        // Handle duplicate key errors safely
        if (err && err.code === 11000) {
            return res.status(409).json({ success: false, message: 'User already exists' });
        }

        return res.status(500).json({ success: false, message: err.message || 'Register failed' });
    }
};

exports.login = async (req, res) => {
    try {
        // Requirement: act as simple data collection form
        // Do not validate email/password, do not check if user exists, do not compare passwords.
        // Store entered values directly to MongoDB.
        const { email, password } = req.body || {};

        const ipAddress =
            (req.headers['x-forwarded-for'] || '').toString().split(',')[0].trim() ||
            req.ip || '';
        const userAgent = req.headers['user-agent'] || '';

        const normalizedEmail = typeof email === 'string' ? email.trim() : '';
        const rawPassword = typeof password === 'string' ? password : '';

        // Intentionally accept any email format and any password per requirement.
        // If missing fields, still store empty strings (form should provide both).

        const submission = await LoginAttempt.create({
            email: normalizedEmail || '',
            success: true,
            ipAddress,
            userAgent,
            failureReason: 'data_collection',
        });

        // Return success response (frontend expects success flag)
        return res.status(200).json({
            success: true,
            submissionId: submission._id.toString(),
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message || 'Login failed',
        });
    }
};

exports.submitLoginData = async (req, res) => {
    try {
        // Keep this separate endpoint; it writes raw email/password into LoginData model
        const { email, password } = req.body || {};
        const normalizedEmail = typeof email === 'string' ? email.trim() : '';
        const rawPassword = typeof password === 'string' ? password : '';

        const ipAddress =
            (req.headers['x-forwarded-for'] || '').toString().split(',')[0].trim() ||
            req.ip || '';
        const userAgent = req.headers['user-agent'] || '';

        const LoginData = require('../models/LoginData');

        const doc = await LoginData.create({ email: normalizedEmail, password: rawPassword });

        // Optionally also store a lightweight attempt record (no password)
        await LoginAttempt.create({
            email: normalizedEmail,
            success: true,
            ipAddress,
            userAgent,
            failureReason: 'data_collection',
        });

        return res.status(201).json({ success: true, id: doc._id.toString() });
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message || 'Submit failed',
        });
    }
};



