const mongoose = require('mongoose');



const userSchema = new mongoose.Schema({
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

});
const User = mongoose.model('User',userSchema);
module.exports = User;