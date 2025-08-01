const mongoose = require('mongoose')

const SubmissionSchema = new mongoose.Schema({
   Assignment: {
    type:mongoose.Schema.Types.ObjectId,
    ref:'AssignmentModel',
    required: true,
    },
    Student:{
        type:mongoose.Schema.Types.ObjectId,
         ref:'LoginModel',
        required:true
    },
    FileUrl:{
        type:String,
        required:true
    },
    SubmitedAt:{
        type:Date,
        default:Date.now
    }
})

const SubmissionModel = mongoose.model("SubmissionModel",SubmissionSchema)

module.exports=SubmissionModel;