import badRequest from '../errors/badRequest.js';
import urlModel from '../models/Url_schema.js';
import user from '../models/User.js';
import nanoid from 'nanoid'

const getAllUrls = async (req, res) => {
    const { id } = req.user
    const urlObj = await urlModel.find({ userId: id }).select('originalUrl shortCode totalClicks');
    res.status(200).json({
        success: true,
        totalLinks: urlObj.length,
        urlObj
    });


}

const getshortSingleUrl = async (req, res) => {
    const { id } = req.body;
    const shortSingleUrl = await urlModel.findOne({ _id: id }).select('shortCode');
    res.status(200).json({
        shortSingleUrl


    })

}
const addAnUrl = async (req, res) => {
    const { id } = req.user
    const { originalUrl, description, title, expiredAt } = req.body
    if (!originalUrl) {
        throw new badRequest("url provided is not correct");

    }
    let shortCode;
    let exists = true;
    while (exists) {
        shortCode = nanoid(7);
        exists = await urlModel.exists({ shortCode });
    }
    const newUrl = await urlModel.create({
        userId: id,
        originalUrl,
        shortCode,
        description,
        title,
        expiredAt,
    });




    res.status(200).json({
        sucess: true,
        data: newUrl,
    });
}
const patchUrl = async (req, res) => {
    res.send("patch this url")
}
const deleteUrl = async (req, res) => {
    res.send("delete this url")
}

export {
    getAllUrls,
    getshortSingleUrl,
    addAnUrl,
    patchUrl,
    deleteUrl
};

