const errorHandler = (err, req, res, next) => {
    const statusCode = err.statusCode || 500
    res.status(statusCode).json({
        msg: err.message || "something went wrong"
    })
}
module.exports = errorHandler;