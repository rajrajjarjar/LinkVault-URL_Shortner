require('dotenv').config();

const { Unauthenticated } = require('../errors/index');
const jwt = require('jsonwebtoken')
const authIt = async (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        throw new Unauthenticated('no token provided')
    }
    const token = authHeader.split(' ')[1];
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        const { id, email } = decoded;
        req.user = { id, email };
        next()
    }
    catch (error) {
        throw new Unauthenticated("user is not allowed to access");

    }

}
module.exports = authIt;