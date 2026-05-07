const usermodel=require('../model/user.model')
const jwt=require('jsonwebtoken')
const bcrypt=require('bcrypt')


async function registerUser(req,res)
{
const{email,password,username,role="user"}=req.body
const hashpassword=await bcrypt.hash(password,10)
const isuserexists=await usermodel.findOne({
    $or:[
        {email},
        {username}
    ]
})
if(isuserexists)
{
    return res.status(409).json({
        success:false,
        message:"user already exist with this email or username"
    })
}
const user=await usermodel.create({
    username,
    email,
    password:hashpassword,
    role
})
const token =jwt.sign({
    id:user._id,
    role:user.role
},"333c95200ce915d3b696c1a929356026bfaed5d4")
res.cookie("token",token) 
res.status(201).json({
    success:true,
    message:"user created successfully",
    user
})
}
async function loginUser(req,res)
{
    const {email,username,password}=req.body
    const user= await usermodel.findOne({
        $or:[
            {username},
            {email}
        ]
    })
    if(!user)
    {
        return res.status(401).json({
            success:false,
            message:"wrong credentials"
        })
    }
    const checkpassword=await bcrypt.compare(password,user.password)
    if(!checkpassword)
    {
        return res.status(401).json({
            success:false,
            message:"invalid password"
        })
    }
    const token =jwt.sign({
    id:user._id,
    role:user.role
},"333c95200ce915d3b696c1a929356026bfaed5d4")
res.cookie("token",token)
res.status(200).json({
    message:"user login successfully",
    user:{
        id:user._id,
        email:user.email,
        password:user.password,
        role:user.role
    }
})
}
async function logoutuser(req,res)
{
    res.clearCookie('token')
    res.status(200).json({
        message:"user logout"
    })
}
module.exports={registerUser,loginUser,logoutuser} 