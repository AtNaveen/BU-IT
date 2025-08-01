const express = require('express')
const jwt = require('jsonwebtoken')
const AnnouncementModel = require('../models/announcement')
const {VerifyUser,authizeRoles} = require('../middleware/verify')
const router = express.Router()

router.post('/create_Announcement',VerifyUser,authizeRoles('staff'), async (req, res) => {
    try {
       const {news} = req.body;

        const announcement = new AnnouncementModel({
           news,
            postedBy:req.user.userid
        });
        await announcement.save();
        return res.status(201).json({ message: "Announcement Created" });

    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
});

router.get('/announcement/all',VerifyUser,async(req,res)=>{
    try{
    const announcements = await AnnouncementModel.find().populate('postedBy', 'email role')  

     return res.status(201).json({ announcements })
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
})

router.delete('/announcement/delete/:id',VerifyUser,authizeRoles('staff'),async(req,res)=>{
    const announcement = await AnnouncementModel.findById(req.params.id)

    if(!announcement){
        return res.status(402).json({ message: "Announcement not found" });
    }
    await announcement.deleteOne();
    res.status(201).json({ message: "Announcement Deleted Successfully" });
})

module.exports=router;