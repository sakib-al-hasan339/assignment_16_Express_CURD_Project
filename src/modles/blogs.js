// src/models/Blog.js

let blogs = [{id : 0,title : 'defult',content:'javascript',status:'true'}];         // In-memory blog list
let id = 1;             // Auto-incrementing blog ID

module.exports = {
  blogs,
  getNewId: () => id++,
};
