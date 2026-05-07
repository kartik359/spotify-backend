const {body,validationResult}=require('express-validator')
async function validateResult(req,res,next)
{
    const errors=validationResult(req)
    if(!errors.isEmpty())
    {
    res.status(400).json({
      errors:errors.array()
    })
}
next()
}
const registerUserValidationRules=[
    body("username")
    .isString()
    .withMessage("username must be a string")
    .isLength({min:3,max:20})
    .withMessage("username length must be between 3 and 20"),
    body("email")


    .isEmail()
    .withMessage("invalid email address"),


    body("password")
    .isLength({min:3,max:16})
    .withMessage("password length must be between 3 and 16"),
    validateResult
]
module.exports={registerUserValidationRules}