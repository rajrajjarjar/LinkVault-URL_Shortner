require('dotenv').config();
const jwt = require('jsonwebtoken');
const { unauthenticated } = require('../errors/index');
const jwt = require('jsonwebtoken')
const authIt = async (req, res) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearere ')) {
        throw new unauthenticated('no token provided')
    }
    const token = authHeader.split(' ')[1];
    try {
        const decoded = jwt.verify(token, proccess.env.JWT_SECRET)
        const { name, email } = decoded;
        req.user = { name, email };
        next()
    }
    catch (error) {
        throw new unathenticated("user is not allowed to access");

    }

}
module.exports = authIt;