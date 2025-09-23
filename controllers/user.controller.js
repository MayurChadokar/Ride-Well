const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
require('dotenv').config();
const JWT_SECRET = process.env.JWT_SECRET;
const authMiddleware = require("../middlewares/auth.middleware");


module.exports.registerUser = async (req, res) => {
    try {
        const { FullName, Email, Password } = req.body;
        const { FirstName, LastName } = FullName || {};

    if (!FirstName ||!LastName|| !Email || !Password) {
            return res.status(400).json({
                message: "All fields are required",
                status: false
            });
        }

        const isAlreadyRegistered = await User.findOne({ Email });
        if (isAlreadyRegistered) {
            return res.status(409).json({
                message: "User is already registered",
                status: false
            });
        }

        const hashedPassword = await bcrypt.hash(Password, 10);

        const newUser = await User.create({
            FullName: { FirstName, LastName }, 
            Email,
            Password: hashedPassword
        });

        // Remove password before sending the response
        const userWithoutPassword = {
            _id: newUser._id,
            FullName: newUser.FullName,
            Email: newUser.Email
        };

        return res.status(201).json({
            message: "User registered successfully",
            status: true,
            data: userWithoutPassword
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Internal Server Error",
            status: false
        });
    }
};

module.exports.loginUser = async (req, res,next) => {
    try {
        const { Email, Password } = req.body;

        if (!Email || !Password) {
            return res.status(400).json({
                message: "All fields are required",
                status: false
            });
        }
        const existingUser = await User.findOne({ Email });
        if (!existingUser) {
            return res.status(404).json({
                message: "User is not registered",
                status: false
            });
        }
        const isPasswordCorrect = await bcrypt.compare(Password, existingUser.Password);
        if (!isPasswordCorrect) {
            return res.status(401).json({
                message: "Invalid credentials",
                status: false
            });
        }
        const token = jwt.sign({_id: existingUser._id }, JWT_SECRET, { expiresIn: '1d' });
        return res.cookie('token', token, {
            httpOnly: true,
            maxAge: 24 * 60 * 60 * 1000 // 1 day
        }).status(201).json({
            message: "login Successful",
            status: true,
            data: {
                FullName: existingUser.FullName,

                _id: existingUser._id,
                token
            }
        })

    }
    catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Internal Server Error",
            status: false
        });
    }
};
// t
module.exports.getUserProfile = async (req,res,next)=>{
     res.status(200).json({
        message:"User profile fetched successfully",
        status:true,
        data:req.user
     }) 
    }


// user logout controller
module.exports.logoutUser = (req, res,next) => {
    res.clearCookie('token').status(200).json({
        message: "Logout Successful",
        status: true,
    });
};



