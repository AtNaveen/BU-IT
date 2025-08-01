const mongoose = require('mongoose')

const LoginSchema = new mongoose.Schema({
   email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,    
    trim: true           
}
,
     password:{
        type:String,
        required:true
    },
    role:{
        type:String,
        enum:['student','staff'],
        required:true
    }
})

const LoginModel = mongoose.model("LoginModel",LoginSchema)

module.exports=LoginModel;