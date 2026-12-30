const urlModel = require('../models/Url_schema');

const getAllUrls = async (req, res) => {
    res.send("getting you all the urls")
}

const getSingleUrl = async (req, res) => {
    res.send("getting you single url")
}
const addAnUrl = async (req, res) => {


    res.send("addding postmon to the deck son")
}
const patchUrl = async (req, res) => {
    res.send("patch this url")
}
const deleteUrl = async (req, res) => {
    res.send("delete this url")
}

module.exports = {
    getAllUrls,
    getSingleUrl,
    addAnUrl,
    patchUrl,
    deleteUrl
};

