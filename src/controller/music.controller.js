const musicModel=require('../model/music.model')
const jwt=require('jsonwebtoken')
const {uploadFile}=require('../services/storage.service')
const albumModel=require('../model/album.model')
async function createMusic(req,res)
{
    
    try{
     
    
    const {title}=req.body;
    const file=req.file;
    const result=await uploadFile(file.buffer.toString('base64'))
    const music=await musicModel.create({
        uri:result.url,
        title,
        artist:req.user.id
    })    
    res.status(201).json({
        message:"music created successfully",
        music
    })
    }
    catch(err)
    {
         console.log(err);
    return res.status(500).json({
        message: "Upload failed",
        error: err.message
        })
    }
}
async function createAlbum(req,res)
{
   
    
    try{
   const {tittle,music}=req.body
   const album=await albumModel.create({
    tittle:tittle,
    artist:req.user.id,
    music:music,
   })
   res.status(201).json({
    message:"album created successfully",
    album:{
        id:album._id,
        tittle:album.tittle,
        artist:album.artist,
        music:album.music,
    }
   })
    }
    catch(err)
    {
         
         console.log(err);
    return res.status(500).json({
        message: "Upload failed",
        error: err.message
        })
    }
}
async function getAllMusic(req,res)
{  try{
    const music=await musicModel.find().skip(1).limit(200).populate('artist')
    return res.status(201).json({
        message:"all song fetch successfully",
        music:music
    })}
    catch(err)
    {
        return res.status(401).json({
            message:"internal server error while fetching the music",
            error:err.message
        })
    }
}
async function getAllAlbum(req,res)
{  try{
    const album=await albumModel.find().select("tittle artist").populate("artist","username email")
    res.status(201).json({
        message:"all album fetch successfully",
        albums:album
    })
}
catch(err)
    {
        return res.status(401).json({
            message:"internal server error while fetching the album",
            error:err.message
        })
    }

}
async function getalbumById(req,res)
{try{
    const albumid=req.params.albumId
    const albumbyid=await albumModel.findById(albumid).populate("artist","username email").populate("music")
    res.status(201).json({
        message:" album fetch successfully of the artist",
        album:albumbyid
    })
}
catch(err)
    {
        return res.status(401).json({
            message:"internal server error while fetching the album",
            error:err.message
        })
    }
}
module.exports={createMusic,createAlbum,getAllMusic,getAllAlbum,getalbumById} 