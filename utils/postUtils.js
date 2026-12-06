const postBodyValidator = async ({title, description}) => {
    return new Promise((resolve, reject) => {
        if(!title || !description) reject("Missing post data!")
        
        if(typeof title != 'string') reject("Title is not a text")
        if(typeof description != 'string') reject("Description is not a text")

        resolve()
    })
}

module.exports = postBodyValidator;