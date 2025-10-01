let modles = require('../modles/blogs')


exports.delete = async (req,res)=>{
   const x = parseInt(req.params.id)
  const index = modles.blogs.findIndex(b => b.id === x);
   

  if (index === -1) return res.status(404).json({ message: 'Blog not found' });

  modles.blogs.splice(index, 1);

  res.json({ message: 'Blog deleted successfully' });
}