const express = require('express');
const router = express();
const {
    getAllUrls,

    addAnUrl,
    patchUrl,
    deleteUrl
} = require('../controllers/method')

const {
    register
} = require('../controllers/login');
router.route('/').get(getAllUrls);
router.route('/addUrl').post(addAnUrl);
router.route('/patch').patch(patchUrl);
router.route('/register').post(register);

module.exports = router;


