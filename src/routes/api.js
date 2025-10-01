let express = require('express');
let controllers = require('../controllers/blog')
let router = express.Router();


//post
let post = require('../controllers/post')
//delete
let deletes = require('../controllers/delete')
//update
let update = require('../controllers/update')



//rout
router.get('/',controllers.getAll)
router.get('/:id',controllers.getSingle)
//post
router.post('/create',post.postProucts)
//update
router.put('/update/:id',update.blogUpdate)
//delete
router.delete('/delete/:id',deletes.delete)

module.exports = router

