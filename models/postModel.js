const postSchema = require("../schemas/postSchema")

const createPost = async ({ title, description, userId, imageUrl }) => {
    return new Promise(async (resolve, reject) => {
        const post = new postSchema({
            title, description, creationDateTime: Date.now(), userId: userId, imageUrl: imageUrl || null
        })
        try {
            const postObj = await post.save()
            resolve(postObj)
        } catch (error) {
            reject(error)
        }
    })
}
const getPosts = async (userId) => {
    return new Promise(async (resolve, reject) => {
        try {
            const posts = await postSchema.findById(userId)
            resolve(posts)
        }
        catch (error) {
            reject(error)
        }


    })
}

const editPost = async (id, obj) => {
    return new Promise(async (resolve, reject) => {
        try {
            const postObj = await postSchema.findByIdAndUpdate(id, obj)
            resolve(postObj)
        } catch (error) {
            reject(error)
        }
    })
}

module.exports = { createPost, getPosts, editPost }