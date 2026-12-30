const mongoose = require('mongoose');


const User = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        lowercase: true,
        unique: true,
        trim: true
    },
    password: {
        type: String,
        required: true,
        minLength: 6
    },



}, {
    timestamps: true
})

const user = mongoose.model('user', User);
module.exports = user;