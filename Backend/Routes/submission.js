const express = require('express')
const jwt = require('jsonwebtoken')
const multer = require('multer')
const SubmissionModel = require('../models/submit')
const AssginmentModel = require('../models/assignmentmodel')
const {VerifyUser,authizeRoles} = require('../middleware/verify')
const router = express.Router()

const storage = multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,'submissions/')
    },
    filename:(req,file,cb)=>{
        const uniquename = Date.now() + '-' +file.originalname;
        cb(null,uniquename)
    }
})

const upload = multer({storage})

router.post('/submit/:assignmentId',VerifyUser,authizeRoles('student'),upload.single('file'),async(req,res)=>{
    try{
     const {assignmentId} = req.params;

     const alreadySubmitted = await SubmissionModel.findOne({
         Assignment:assignmentId,
        Student:req.user.userid
     })
     if(alreadySubmitted){
        return res.status(401).json({ message: "Already Assignment Submitted " });
    }
const assignment = await AssginmentModel.findById(assignmentId)
if(!assignment){
        return res.status(401).json({ message: "Assignment not found " });
    }  

    if(new Date()>new Date(assignment.deadline)){
        return res.status(401).json({ message: "Assignment not Submitted deadline has passed" });
    }

     const filepath = req.file.path;

     const newSubmission = new SubmissionModel ({
        Assignment:assignmentId,
        Student:req.user.userid,
        FileUrl:filepath
     })
     await newSubmission.save()

      res.status(201).json({ message: "Assignment Submitted " });
    }catch (err) {
        return res.status(500).json({ message: err.message });
    }
})

router.get('/views/:assignmentId',VerifyUser,authizeRoles('staff'),async(req,res)=>{
    try{
        const {assignmentId} = req.params;
      const submissions = await SubmissionModel.find({Assignment:assignmentId}).populate('Student','email').populate('Assignment','title')
       res.json(submissions)
    }catch (err) {
        return res.status(500).json({ message: err.message });
    }
})

// Add this in your submission route file
router.get('/mysubmission/:assignmentId', VerifyUser, authizeRoles('student'), async (req, res) => {
  try {
    const { assignmentId } = req.params;
    const submission = await SubmissionModel.findOne({
      Assignment: assignmentId,
      Student: req.user.userid
    });
    res.json({ submitted: !!submission });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

const fs = require('fs');
const path = require('path');
const archiver = require('archiver');

// Download all submissions for a specific assignment
router.get('/downloadAll/:assignmentId', VerifyUser, authizeRoles('staff'), async (req, res) => {
  try {
    const { assignmentId } = req.params;

    const submissions = await SubmissionModel.find({ Assignment: assignmentId }).populate('Student', 'email');

    if (submissions.length === 0) {
      return res.status(404).json({ message: "No submissions found" });
    }

    const zip = archiver('zip', { zlib: { level: 9 } });

    res.setHeader('Content-Disposition', `attachment; filename=submissions-${assignmentId}.zip`);
    res.setHeader('Content-Type', 'application/zip');

    zip.pipe(res);

    submissions.forEach((submission) => {
      const filePath = submission.FileUrl;
      const fileName = `${submission.Student.email}-${path.basename(filePath)}`;
      zip.file(filePath, { name: fileName });
    });

    zip.finalize();
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

module.exports=router;