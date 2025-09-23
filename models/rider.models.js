const mongoose = require('mongoose');

const riderSchema = new mongoose.Schema({
    FullName: {
        FirstName:{
            type:String,
            required:true,
            trim:true,
            minlength:[3,'This is too short fill atleast  3 characters']
        },
        LastName:{
            type:String,
            required:true,
            trim:true,
        }
    },
    Email:{
        type:String,
        required:true,
        unique:true,
        trim:true,
    },
    Password:{
        type:String,
        required:true,
        trim:true,
        minlength:[6,'This is too short fill atleast  6 characters']
    },
    socketId:{
        type:String,
    },
    status:{
        type:String,
        enum:['active','inactive'],
        default:'inactive'
    },
    vehicle:{
        color:{
            type:String,
            required:true,
        },
        plate:{
            type:String,
            required:true,
            unique:true,
            trim:true,

        },
        capacity:{
            type:Number,
            required:true,
        },
        VehicleType:{
            type:String,
            enum:['bike','car','auto'],
            required:true,
        }
    },
        location:{
            ltd:{
                type:Number,
                
            },
            lng:{
                type:Number
        }
    }
});
const Rider = mongoose.model('Rider',riderSchema);
module.exports = Rider;