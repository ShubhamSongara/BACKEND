const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({   //mongoose is used to help us for all the database related work 
    username: String,    //mongoose.connect connects the database 
    email: {
        type : String,
        unique: true
    },
    password: String//mongoose.Schema helps to make the schema here 
})

const userModel = mongoose.model("user",userSchema)   //mongoose.model helps to create a usermodel of the userSchema type of schema

module.exports = userModel;