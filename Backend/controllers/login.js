const user = require('../models/User');
const { badRequest } = require('../errors/index');
const bcrypt = require('bcrypt')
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
    const hashedPassword = await bcrypt(password, 10);
    const newUser = await user.create({
        name: name,
        email: email,
        password: hashedPasssword,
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

module.exports = {
    register
}