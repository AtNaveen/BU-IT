const express = require('express')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const LoginModel = require('../models/login')
const {VerifyUser,authizeRoles} = require('../middleware/verify')
const router = express.Router()
const JWT_SCERET = "IT"


router.post('/register', async (req, res) => {
    try {
        const rawEmail = req.body.email;
        const password = req.body.password;
        const role = req.body.role;

        const email = rawEmail?.toLowerCase()?.trim();

        if (!email || !password || !role) {
            return res.status(400).json({ message: "All fields are required" });
        }

        if (!['student', 'staff'].includes(role)) {
            return res.status(400).json({ message: "Invalid role" });
        }

        const existsUser = await LoginModel.findOne({ email });
        if (existsUser) {
            return res.status(409).json({ message: "User already exists" });
        }

        const hashpassword = bcrypt.hashSync(password, 10);

        const newUser = new LoginModel({
            email,
            password: hashpassword,
            role
        });

        await newUser.save();

        return res.status(201).json({ message: "User registered successfully" });

    } catch (err) {
        console.log("Incoming data:", req.body);
        return res.status(500).json({ message: err.message });
    }
});

router.post('/login',async(req,res)=>{
    try {
    const {email , password}=req.body;
   
    const User = await LoginModel.findOne({email})
    if(!User){
        return res.status(404).json({message:"User Need to be registered"})
    }

    const compare = bcrypt.compareSync(password,User.password)
   if(!compare){
        return res.status(404).json({message:"Invalid Password"})
    }

    const token =jwt.sign({userid:User._id,role:User.role},JWT_SCERET,{expiresIn:'1d'})
   return res.cookie('token',token,{
    httpOnly:true,
    secure:false,
    sameSite: 'lax', 
    maxAge:24*60*60*1000})
    .status(200).json({message:"User Login Successfully",token})
    
    }catch(err){
        
     return res.status(500).json({message:err.message})
}
})

router.get('/staff',VerifyUser,authizeRoles('staff') ,(req,res)=>{
   res.json({message:"Welcome Staff",
    role:req.user.role
   })
})

router.get('/student',VerifyUser,authizeRoles('student') ,(req,res)=>{
   res.json({message:"Welcome Student"})
})

router.get('/user', VerifyUser, async (req, res) => {
  const userDoc = await LoginModel.findById(req.user.userid).lean();
  res.json({
    userid: req.user.userid,
    email: userDoc?.email,
    role: req.user.role
  });
});

module.exports=router;