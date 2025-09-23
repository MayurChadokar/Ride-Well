const rider = require('../models/rider.models.js');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
require('dotenv').config();


module.exports.registerRider =async(req,res)=>{
    try{
        const {FullName,Email,Password,vehicle}=req.body;
        const {FirstName,LastName}=FullName||{};
        const {color,plate,capacity,VehicleType}=vehicle||{};
        if(!FirstName||!LastName||!Email||!Password||!color||!plate||!capacity||!VehicleType){
            return res.status(400).json({
                message:"All fields are required",
                status:false
            });
        }

        const isAlreadyRegistered = await rider.findOne({Email});

        if(isAlreadyRegistered){
            return res.status(409).json({
                message:"email  is already registered",
                status:false
            });
        }
        const hashedPassword = await bcrypt.hash(Password,10);  
        const newRider = await rider.create({
            FullName:{FirstName,LastName},
            Email,
            Password:hashedPassword,
            vehicle:{color,plate,capacity,VehicleType}
        });
        const riderWithoutPassword = {      
            fullName:newRider.FullName,
            Email:newRider.Email,
            vehicle:newRider.vehicle
        };
        return res.status(201).json({
            message:"Rider registered successfully",
            status:true,
            data:riderWithoutPassword
        });

    }
    catch(error){
        console.error(error);
        return res.status(500).json({
            message: "Internal Server Error",
            status: false
        });
    }
}
module.exports.loginRider =async(req,res)=>{
    try{
        const {Email,Password}=req.body;
        if(!Email||!Password){
            return res.status(400).json({
                message:"All fields are required",
                status:false
            });
        }
        const existingRider = await rider.findOne({Email});
        if(!existingRider){
            return res.status(404).json({
                message:"Rider not found",
                status:false
            });
        }
        const isPasswordCorrect = await bcrypt.compare(Password,existingRider.Password);
        if(!isPasswordCorrect){
            return res.status(401).json({
                message:"password is wrong ",
                status:false
            });
        }
        const payload  = {_id:existingRider._id,email:existingRider.Email,role:'rider'};
        const token = jwt.sign(
           payload,
            process.env.JWT_SECRET,
            {expiresIn:'1d'}
        );
        res.cookie('token',token,{httpOnly:true,secure:process.env.NODE_ENV==='production'});
        return res.status(200).json({
            message:"Rider logged in successfully",
            status:true,
            data:{
                id:existingRider._id,
                fullName:existingRider.FullName,
                token
            }
        });
    }
    catch(error){
        console.error(error);
        return res.status(500).json({
            message: "Internal Server Error",
            status: false
        });
    }
}
module.exports.getRiderProfile =async(req,res)=>{
    try{
    }
    catch(error){
        console.error(error);
        return res.status(500).json({
            message: "Internal Server Error",
            status: false
        });
    }
};
module.exports.logoutRider = (req, res) => {
    res.clearCookie('token');
    return res.status(200).json({
        message: "Rider logged out successfully",
        status: true
    });
};

