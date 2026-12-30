require('dotenv').config()
const express = require('express')
const app = express()

const PORT = process.env.PORT || 5000;
const router = require('./routes/routes');
const errorHandler = require('./middleware/error-handler')
const notFound = require('./middleware/notFound')
const connectDb = require('./db/connect')
app.use(express.json())
app.use('/api/v1', router);
app.get('/', (req, res) => {
    res.send("Keeping the beacon alive")
})



//normal middleware












//error middlerware
app.use(notFound);
app.use(errorHandler)
















//database connection


const start = async () => {
    try {
        await connectDb(process.env.MONGODB_URI)
        app.listen(PORT, () => {
            console.log("SUPERRRR SAIYANNNN CCOMEBACK")
        });
    } catch (err) {
        console.error("failed to start the server", err);
    }

}
start();







//app run



