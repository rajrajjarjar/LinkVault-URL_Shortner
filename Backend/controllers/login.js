const user = require('../models/User');
const { badRequest, Unauthenticated } = require('../errors/index');
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
require('dotenv').config();
const register = async (req, res) => {
    const { name, email, password } = req.body;
    if (!name) {
        throw new badRequest("please provide name to register");

    }
    if (!email) {
        throw new badRequest("please provide email to register");

    };
    if (!password) {
        throw new badRequest("please provide password to register");

    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await user.create({
        name: name,
        email: email,
        password: hashedPassword,
    })

    res.status(200).json({
        success: true,
        message: "user registered move ahead",
        user: {
            id: newUser._id,
            name: newUser.name,
            email: newUser.email,

        }
    })
}

const login = async (req, res) => {

    const { email, password } = req.body;
    if (!email || !password) {
        throw new badRequest("wrong credentials entered");
    }
    const u_user = await user.findOne({ email });
    if (!u_user) {
        throw new badRequest('pls register dumbass');

    }
    const isMatch = await bcrypt.compare(password, u_user.password);
    if (!isMatch) {
        throw new Unauthenticated("Wrong password bro");

    }
    const token = jwt.sign({ id: u_user._id, email: u_user.email }, process.env.JWT_SECRET, {
        expiresIn: "1d"
    })
    res.status(200).json({
        success: true,
        message: "login is successful move ahead",
        token: token
    })


}

module.exports = {
    register, login
}