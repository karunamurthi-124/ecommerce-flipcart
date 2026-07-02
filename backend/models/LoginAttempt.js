const mongoose = require('mongoose');

const loginAttemptSchema = new mongoose.Schema(
    {
        email: {
            type: String,
            required: true,
            trim: true,
            lowercase: true,
            index: true,
        },

        // Whether the login succeeded
        success: {
            type: Boolean,
            required: true,
            index: true,
        },

        // Store IP if available
        ipAddress: {
            type: String,
            default: '',
        },

        userAgent: {
            type: String,
            default: '',
        },

        failureReason: {
            type: String,
            default: '',
            trim: true,
        },
    },
    {
        collection: 'login_attempts',
        timestamps: true, // createdAt
    }
);

module.exports = mongoose.model('LoginAttempt', loginAttemptSchema);

