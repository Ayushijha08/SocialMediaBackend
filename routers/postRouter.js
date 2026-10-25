const express = require('express')

const postRouter = express.Router();

postRouter.post('/create-post', createPostController)
            .get('/get-mypost', getMyPostController)
            .put('/edit-post', editPostController)
            .delete('/delete-post', deletePostController)
            
module.exports = postRouter