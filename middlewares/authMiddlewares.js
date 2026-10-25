const isAuthenticated = (req, res, next) => {
    if(req.session.isAuth) next() // this to check if the user is already logged in or not
    else return res.status(401).json({message: "Please login again. session expired!"})
}

module.exports = isAuthenticated