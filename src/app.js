const express = require('express');
const authRoutes = require("./routes/auth.routes"); //auth routes are just independent api been created in this 
const postRoutes = require("./routes/post.routes")
const cookieParser = require("cookie-parser")

const app = express();
app.use(express.json());
app.use(cookieParser());

/*POST /api/auth/register */ 
app.use("/api/auth",authRoutes)   //the api which created using the routers help is now used here with the help of the prefix  api/auth
app.use("/api/post",postRoutes)

module.exports = app;