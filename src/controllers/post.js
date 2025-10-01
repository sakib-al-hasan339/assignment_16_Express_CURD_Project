let modles = require('../modles/blogs')


//post 
exports.postProucts = async (req,res)=>{
  let {title,content,status} = req.body;
  
  let newBlog = {
    id : modles.getNewId(),
    title,
    content,
    status
  }

  modles.blogs.push(newBlog)

  res.status(201).json({ message: 'Blog created successfully', blog: newBlog });

}