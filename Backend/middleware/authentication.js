import 'dotenv/config';

import { Unauthenticated } from '../errors/index.js';
import jwt from 'jsonwebtoken';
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
export default authIt;