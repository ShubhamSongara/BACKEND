const express = requrie('express');
const jwt = require("jsonwebtoken");

const router = express.Router();

router.post("/create", (res,req) => {
    const token = req.cookies.toekn;

    if(!token) {
        res.status(401).json({
            message: "Unauthorized"
        })
    }

    try {
        const decoded = jwt.verify(token,process.env.JWT_SECRET)
        console.log(decoded)   //consoles the _id of the user which was created when the user was created 
        //also a iat was created 
    } catch (err) {
        return res.status(401).json({
            message: "token is invalid"
        })
    }
    
    res.send("Post created successfully")
})

module.export = router;