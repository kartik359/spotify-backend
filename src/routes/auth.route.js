const express=require('express')
const { registerUser,loginUser, logoutuser } = require('../controller/auth.controller')
const { registerUserValidationRules } = require('../middlewares/uservalidation.middleware')
const router=express.Router()
registerUserValidationRules
router.post('/register',registerUserValidationRules,registerUser)
router.post('/login',loginUser)
router.post('/logout',logoutuser)
module.exports=router 