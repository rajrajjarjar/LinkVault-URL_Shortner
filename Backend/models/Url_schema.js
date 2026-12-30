const mongoose = require('mongoose')


const UrlSchema = mongoose.Schema({
    userId: {
        type: String,
        required: true,
        unique: true,
        immutable: true
    },
    originalUrl: {
        type: String,
        required: true,
        trim: true

    },
    shortCode: {
        type: String,
        required: true,
        unique: true,
    },
    title: {
        type: String,
        maxLength: 18,

    },
    description: {
        type: String
    },
    isActive: {
        type: Boolean,
        deault: true,
    },
    expiredAt: {
        type: Date,
        default: 30,
    },
    totalClicks: {
        type: Number,
        default: 0
    },

}, {
    timestamp: true,
})

const urlModel = mongoose.model('url', UrlSchema);
module.exports = urlModel;
