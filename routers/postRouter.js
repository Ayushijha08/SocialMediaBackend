const express = require('express');
const isAuthenticated = require('../middlewares/authMiddlewares');

const postRouter = express.Router();

postRouter.post('/create-post', isAuthenticated, createPostController)
            .get('/get-mypost', getMyPostController)
            .put('/edit-post', editPostController)
            .delete('/delete-post', deletePostController)
            
module.exports = postRouter