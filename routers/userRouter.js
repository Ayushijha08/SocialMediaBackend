const express = require('express');
const {userRegisterController, loginController, logoutController} = require('../controller/authController');
const isAuthenticated = require('../middlewares/authMiddlewares');

const userRouter = express.Router();

userRouter.post('/register', userRegisterController)
            .post('/login', loginController)
            .get('/logout', isAuthenticated, logoutController)
module.exports = userRouter

// server-side-rendering -> .ejs file -> it's basically an HTML file