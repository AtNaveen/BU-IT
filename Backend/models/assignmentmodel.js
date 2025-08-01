const mongoose = require('mongoose')

const AssignmentSchema = new mongoose.Schema({
   title: {
    type: String,
    required: true,
   },
     description:{
        type:String,
    },
    deadline:{
        type:Date,
        required:true
    },
     postedBy:
     {type : mongoose.Schema.Types.ObjectId,
        ref:'LoginModel',
      required:true
     },
     createdAt:{
        type:Date,
        default:Date.now
     }
})

const AssginmentModel = mongoose.model("AssignmentModel",AssignmentSchema)

module.exports=AssginmentModel;