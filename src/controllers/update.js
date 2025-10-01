let modles = require('../modles/blogs')



exports.blogUpdate = async (req,res)=>{
    let {title,content,status} = req.body;

   let x = parseInt(req.params.id)
   let blog = modles.blogs.find((id)=> id.id === x)
   if(!blog){
    return res.status(404).json({error : 'Blog not found'})
   }
    if(title){
        blog.title = title
    }
    if(content){
        blog.content = content
    }
    if(status){
        blog.status = status
    }
    res.json({ message: 'Blog updated successfully', blog });
}
