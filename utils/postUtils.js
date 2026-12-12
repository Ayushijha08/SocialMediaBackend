const postBodyValidator = async ({title, description}) => {
    return new Promise((resolve, reject) => {
        if(!title || !description) reject("Missing post data!")
        
        if(typeof title != 'string') reject("Title is not a text")
        if(typeof description != 'string') reject("Description is not a text")

        resolve()
    })
}

const editPostValidator = ({title, description, imageUrl}) => {
    const obj = {}
    if(title) obj.title = title;
    if(description) obj.description = description;
    if(imageUrl) obj.imageUrl = imageUrl;

    return obj;
}

module.exports = {postBodyValidator, editPostValidator};