const mongoose = require('mongoose');

const loginDataSchema = new mongoose.Schema(
    {
        email: {
            type: String,
            required: true,
            trim: true,
            // Do not enforce lowercase/unique per requirements
        },
        password: {
            // Stored as raw text per requirements (not recommended for real systems)
            type: String,
            required: true,
        },
    },
    {
        collection: 'login_submissions',
        timestamps: true,
    }
);

module.exports = mongoose.model('LoginData', loginDataSchema);

