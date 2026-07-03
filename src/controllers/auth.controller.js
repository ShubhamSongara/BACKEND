const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");   //jwt token is created when we register a new user 
//whenever a new user is registered a jwt token is created 

async function registerUser(req,res) {
    const { username, email, password } = req.body; //reqeust body contains all the values of the email password and username as follows
    
    const isUserAlreadyExits = await userModel.findOne({
        email
    })

    if(isUserAlreadyExits) {
        return res.status(409).json({
            message: "User already exits"
        })
    }

    const user = await userModel.create({    //the usermodel helps us to create a user based on predefined structure 
        username, email, password
    })    //here the user is created with the credential that sent by the new user 

    const token = jwt.sign({    //jwt helps in creation of new secret token using a unique id which is created by the mongodb itself when a user is registed
        id:user._id   //using this _id and a JWT SECRET a token is created this helps to server which user has came and to show the user 
    }, process.env.JWT_SECRET)

    res.cookie("token",token)    //when a user is created server make a unique id jwt token and sent it to the cookie which is inside the user browser using this 
    //it is sent to it and when a user request the server it is always that whatever is stored inside the cookie it is sent to the server 
    //always cookie is sent to the server 

    res.status(201).json({
        message:"User registered successfully",
        user
    })
}

module.exports = { registerUser }