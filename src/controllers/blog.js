let modles = require('../modles/blogs')

//get all 
exports.getAll = async (req,res)=>{
    res.status(200).json({blog : modles.blogs})
}
//get single by id
exports.getSingle = async (req,res)=>{
   let x = parseInt(req.params.id)
   let blog = modles.blogs.find((id)=> id.id === x)
   if(!blog){
    return res.status(404).json({error : 'Blog not found'})
   }
   res.json(
    { message: 'Blog fetched successfully', blog }
   )
}







