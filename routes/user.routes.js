const {registerUser, loginUser, logoutUser, getUserProfile} = require('../controllers/user.controller');
const express = require('express');
const router = express.Router();
const cookieParser = require('cookie-parser');  
const authUser= require("../middlewares/auth.middleware");
router.use(cookieParser());

router.post('/register',registerUser);
router.post('/login',loginUser);
router.post('/logout',authUser,logoutUser);
router.get('/profile',authUser,getUserProfile);
module.exports = router;            
