const mongoose=require('mongoose')
async function connectDB()
{try{
    await mongoose.connect(process.env.DB_URL)
    console.log("database connected successfully")}
    catch(err)
    {
        console.error("error occured while creating the database ",err)
    }
}
module.exports=connectDB