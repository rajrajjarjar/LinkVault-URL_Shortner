const notFound = (req, res, next) => {
    res.status(404).send("no such routes exist")
}

module.exports = notFound