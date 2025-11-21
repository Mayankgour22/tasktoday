
const userModel = require("../models/user")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const nodemailer  = require("nodemailer")

const signup = async(req,res)=>{
 const { firstname,  lastname,  password, email} = req.body
  const salt = await bcrypt.genSalt(10)
  const hashedpass = await bcrypt.hash(password , salt)
  const user = await userModel.findOne({email:email})
  if(user){
    
    res.status(400).send({msg:"user already there"})
    
  }
  
    
  const createuser = await userModel.create({
         firstname:firstname,
     lastname:lastname,
     email:email,
    password:hashedpass
    })
   console.log("user created")

   res.send("user created")
}
const login = async(req,res)=>{
    const { password, email}=req.body
    const user = await userModel.findOne({email})
    if(!user){
        res.status(500).send("invalid email or password")
     }
    const ismatch = await bcrypt.compare(password , user.password)
    if(!ismatch){
        res.status(500).send("invalid password")
    }
    console.log(ismatch)
    const token = jwt.sign(
        {id:user._id},
        process.env.JWT_SECRET,
        {expiresIn:"7d"}
    )
    console.log(token)
    res.status(200).json({message:"Login SUccess", 
        token,
        user:{
            id:user._id,
            firstname:user.firstname,
            lastname:user.lastname
        }
    })
}
const forgetpassword=async(req,res)=>{
    const {email} = req.body ;
    console.log(req.body)
    
    const user = await userModel.findOne({email})
    const resetLink = `http://localhost:3000/reset-password`
    if(!user){
        res.status(400).send("email not found")

    }
    const token = jwt.sign({
        id:user._id
    },
process.env.JWT_SECRET,
{expiresIn:"5m"})
    const transporter = nodemailer.createTransport({
   service:"gmail",
  auth: {
    user: process.env.SMTP_EMAIL,
    pass: process.env.SMTP_PASSWORD,
  },
});
const info = await transporter.sendMail({
    from:  process.env.SMTP_EMAIL,
    to: email,
    subject: "password reset link",
    html: `<a href="${resetLink}">${resetLink}</a>`, // HTML body
  });
  console.log(token)
 res.send("email send")
}
const resetpassword = async(req,res)=>{
    const token = req.query.token 
    console.log(req.query)
    const { password, confirmpassword}=req.body
    if(password!==confirmpassword){
        res.status(400).send("password not match")
    }
    const decoded = await jwt.verify(token , process.env.JWT_SECRET)
    const userid = decoded.id
    const salt = await bcrypt.genSalt(10);
    const hashedpass = await bcrypt.hash(password,salt)
    await userModel.findByIdAndUpdate(userid, {
        password:hashedpass
    })
    res.send("password reset success")

}

module.exports={
    signup,
    login,
    forgetpassword,
    resetpassword
}