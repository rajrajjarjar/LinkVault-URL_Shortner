import mongoose from 'mongoose';


const UrlSchema = mongoose.Schema({
    userId: {
        type: String,
        required: true,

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
        default: true,
    },
    expiredAt: {
        type: Date,
        default: date.now() + 30 * 24 * 60 * 60 * 1000,
    },
    totalClicks: {
        type: Number,
        default: 0
    },

}, {
    timestamp: true,
})

const urlModel = mongoose.model('url', UrlSchema);
export default urlModel;
