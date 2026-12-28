const express = require('express');
const router = express();
const {
    getAllUrls,

    addAnUrl,
    patchUrl,
    deleteUrl
} = require('../controllers/method')
router.route('/').get(getAllUrls);
router.route('/addUrl').post(addAnUrl);
router.route('/patch').patch(patchUrl);

module.exports = router;


