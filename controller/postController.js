const createPost = require("../models/postModel");
const postBodyValidator = require("../utils/postUtils");

const createPostController = async (req, res) => {
    const {title, description } = req.body
    const userId = req.session.user.userID;
    try {
        await postBodyValidator(req.body)
    } catch(err) {
        return res.status(400).json({suceess: false, message: err})
    }
    try {
        const post = await createPost({...req.body, userId});
        return res.status(201).json({success: true, message: "Post created successfully!"})
    } catch (error) {
        return res.status(500).json({success: false, message: "Interval server error", error: error})
    }
}

const getMyPostController = async (req, res) => {

}

const editPostController = async (req, res) => {

}

const deletePostController = async (req, res) => {

}

module.exports = {createPostController, getMyPostController, editPostController, deletePostController}

// google maps -> 

// 

// Thinking Fast & Slow - 