const jwt =require('jsonwebtoken')
const JWT_SCERET = "IT"

exports.VerifyUser = (req,res,next)=>{

  const token =req.cookies.token;
  if(!token){
   return res.status(401).json({message:"No token in cookie"})
  }
  try{
    const decoded = jwt.verify(token,JWT_SCERET)
    req.user=decoded;
    next()
  }
   catch(err){
     return res.status(500).json({message:err.message})
   }
}

exports.authizeRoles = (...allowedRoles) => {
    return(req,res,next) => {
        if(!allowedRoles.includes(req.user.role)){
             return res.status(401).json({msg:"Access Denied"});
        }
        next();
    }
}
