const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            trim: true,
        },

        email: {
            type: String,
            trim: true,
            lowercase: true,
            unique: true,
            required: true,
            index: true,
        },

        password: {
            // stored as hashed password
            type: String,
            required: true,
        },

        loginTime: {
            type: Date,
            default: Date.now,
        },
    },
    {
        collection: 'users',
        timestamps: true, // createdAt
    }
);

module.exports = mongoose.model('User', userSchema);

