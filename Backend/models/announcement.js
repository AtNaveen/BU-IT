const mongoose = require('mongoose')

const AnnouncementSchema = new mongoose.Schema({
   news: {
    type: String,
    required: true,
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

const AnnouncementModel = mongoose.model("AnnouncementModel",AnnouncementSchema)

module.exports=AnnouncementModel;