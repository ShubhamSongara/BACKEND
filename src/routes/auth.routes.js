const express = require('express');
const authController = require('../controllers/auth.controller');

const router = express.Router();

/*POST /api/auth/register is its name this is written inside the app.js file */ 
router.post("/register", authController.registerUser)  //logic of the api is been written inside the controller file 



module.exports = router;