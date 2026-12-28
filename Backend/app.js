const express = require('express')
const app = express()

const PORT = process.env.PORT || 5000;
const router = require('./routes/routes');
const errorHandler = require('./middleware/error-handler')
const notFound = require('./middleware/notFound')
app.use('/api/v1', router);
app.get('/', (req, res) => {
    res.send("Keeping the beacon alive")
})



//normal middleware
require('dotenv').config()
app.use(express.json())










//error middlerware
app.use(notFound);
app.use(errorHandler)























//app run
app.listen(PORT, () => {
    console.log("SUPERRRR SAIYANNNN CCOMEBACK")
});


