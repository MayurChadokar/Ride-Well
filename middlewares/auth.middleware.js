const user = require('../models/user.js');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
require('dotenv').config();
const JWT_SECRET = process.env.JWT_SECRET;


const authUser = async (req,res,next)=>{
    try{
    const token = req.cookies.token || req.header('Authorization')?.replace('Bearer ', '');
    if(!token){
        return res.status(401).json({
            message:"No token provided",
            status:false
        });
    }
    const decoded = jwt.verify(token,JWT_SECRET);
    const userDecoded= await user.findById(decoded._id);
    if(!userDecoded){
        return res.status(401).json({
            message:"User not found",
            status:false
        });
    }
    req.user = userDecoded;
    next();

}
catch(error){

    console.error(error);
    return res.status(500).json({
        message: "Internal Server Error",
        status: false
    });
}
};


// create a rider auth middleware 
module.exports.riderAuth = async(req,res,next)=>{
    try{
        const token  = req.cookies.token || req.header('Authorization')?.replace('Bearer ', '');
        if(!token){
            return res.status(401).json({
                message:"No token provided",
                status:false,
            

            });
        }
            const decoded = jwt.verify(token,JWT_SECRET);
            if(decoded.role !== 'rider'){
                return res.status(403).json({
                    message:"Access denied",
                    status:false
                });
            }
            req.rider = decoded;
            next();
        }
    

    catch(error){
        console.error(error);
        return res.status(500).json({
            message:"Internal Server Error",
            status:false
        });
    }
}
module.exports = authUser;
