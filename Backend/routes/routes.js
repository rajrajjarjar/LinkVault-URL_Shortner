import express from 'express';
const router = express.Router();
import {
    getAllUrls,

    addAnUrl,
    patchUrl,
    deleteUrl
} from '../controllers/method.js';
import authIt from '../middleware/authentication.js';

import {
    register,
    login
} from '../controllers/login.js';
router.route('/').get(authIt, getAllUrls);
router.route('/addUrl').post(authIt, addAnUrl);
router.route('/patch').patch(patchUrl);
router.route('/register').post(register);
router.route('/login').post(login)

export default router;


