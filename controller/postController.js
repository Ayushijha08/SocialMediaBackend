const { createPost, getPosts, editPost } = require("../models/postModel");
const { postBodyValidator, editPostValidator } = require("../utils/postUtils");

const createPostController = async (req, res) => {
    const { title, description } = req.body;
    const userId = req.session.user.userID;
    try {
        await postBodyValidator(req.body);
    } catch (err) {
        return res.status(400).json({ suceess: false, message: err });
    }
    try {
        const post = await createPost({ ...req.body, userId });
        return res
            .status(201)
            .json({ success: true, message: "Post created successfully!" });
    } catch (error) {
        return res
            .status(500)
            .json({ success: false, message: "Interval server error", error: error });
    }
};

const getMyPostController = async (req, res) => {
    const userId = req.session.user.userID;

    try {
        const posts = await getPosts(userId);
        return res
            .status(200)
            .json({ success: true, message: "Post fetched successfuly", posts });
    } catch (error) {
        return res
            .status(500)
            .json({ success: false, message: "Internal Server Error", error: error });
    }
};

const editPostController = async (req, res) => {
    const { title, description, imageurl } = req.body;
    const { id } = req.params;
    const finalData = editPostValidator(req.body);
    try {
        const updatedPostObj = await editPost(id, finalData)
        return res
            .status(200)
            .json({ success: true, message: "Post updated successfully!" });
    } catch (error) {
        return res
            .status(500)
            .json({ success: false, message: "Interval server error", error: error });
    }
};

const deletePostController = async (req, res) => { };

module.exports = {
    createPostController,
    getMyPostController,
    editPostController,
    deletePostController,
};

// google maps ->

//

// Thinking Fast & Slow -
