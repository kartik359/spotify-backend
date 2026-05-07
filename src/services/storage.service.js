const {ImageKit}=require("@imagekit/nodejs")
const ImageKitClient=new ImageKit({
    privateKey:"private_Xkn3Osa9StZIMjtRzjsKkF7ZYLA="
})
async function uploadFile(file)
{
   const result=await ImageKitClient.files.upload({
    file,
    fileName:"music_"+Date.now(),
    folder:"spotify"
   })
   return result;
}
module.exports={uploadFile}