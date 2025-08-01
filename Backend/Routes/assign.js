const express = require('express')
const jwt = require('jsonwebtoken')
const AssginmentModel = require('../models/assignmentmodel')
const {VerifyUser,authizeRoles} = require('../middleware/verify')
const router = express.Router()

router.post('/create_Assignment',VerifyUser,authizeRoles('staff'), async (req, res) => {
    try {
       const {title,description,deadline} = req.body;

        const assignment = new AssginmentModel({
            title,
            description,
            deadline,
            postedBy:req.user.userid
        });
        await assignment.save();
        return res.status(201).json({ message: "Assignment Created" });

    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
});

router.get('/all',VerifyUser,async(req,res)=>{
    try{
        const assignments = await AssginmentModel.find().populate('postedBy','email role')
     return res.status(201).json({ assignments })
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
})

router.delete('/delete/:id',VerifyUser,authizeRoles('staff'),async(req,res)=>{
    const assignment = await AssginmentModel.findById(req.params.id)

    if(!assignment){
        return res.status(402).json({ message: "Assignment not found" });
    }
    await assignment.deleteOne();
    res.status(201).json({ message: "Assignment Deleted Successfully" });
})

module.exports=router;