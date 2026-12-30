const express = require('express');
const router = express();
const {
    getAllUrls,

    addAnUrl,
    patchUrl,
    deleteUrl
} = require('../controllers/method')
const authIt = require('../middleware/authentication')

const {
    register,
    login
} = require('../controllers/login');
router.route('/').get(getAllUrls);
router.route('/addUrl').post(addAnUrl);
router.route('/patch').patch(patchUrl);
router.route('/register').post(register);
router.route('/login').post(login)

module.exports = router;


