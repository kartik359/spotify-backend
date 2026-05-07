const jwt=require('jsonwebtoken')
async function authArtist(req,res,next)
{
    const token=req.cookies.token
    if(!token)
    {
    return res.status(401).json({
        message:"unothorized"
    })
    }
    try{
   const decode=jwt.verify(token,"333c95200ce915d3b696c1a929356026bfaed5d4")
   if(decode.role!=="artist")
   {
    return res.status(401).json({
        message:"you are not permitted to create a music or album"
    })
   }
   req.user=decode
   next()
    }
    catch(err)
    {
        return res.status(401).json({
            message:"unothorized",
             error:err.message
        })
       
    }
}
module.exports=authArtist