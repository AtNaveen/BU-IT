const express= require('express')
const mongoose=require('mongoose')
const cors = require('cors')
const path = require('path')
const cookieParser = require('cookie-parser')
const app = express()

app.use(cors({
  origin:"http://localhost:5173",
  credentials:true
}))
app.use(cookieParser())
app.use(express.json())


const Routes = require('./Routes/auth')
app.use('/api',Routes)

const AssignRoutes = require('./Routes/assign')
app.use('/api',AssignRoutes)

const AnnounceRoutes = require('./Routes/announce')
app.use('/api',AnnounceRoutes)

const SubmitAssign = require('./Routes/submission')
app.use('/api',SubmitAssign)
app.use('/submissions',express.static(path.join(__dirname,'submissions')))

mongoose.connect("mongodb://127.0.0.1:27017/ITDEP")
  .then(()=>{
    console.log("DB CONNECTED")
   app.listen(8080,()=>{console.log("SERVER CONNECTED")})})
   .catch(()=>{console.log("DB NOT CONNECTED")})

 