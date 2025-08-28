const express=require("express")
const blogRouter=express.Router();

const {upload}=require("../middleware/upload")

const {handleBlogPost,handleShowBlogPost}=require("../controllers/blog")

blogRouter.post("/",upload.single("coverImage"),handleBlogPost)
blogRouter.get("/:id",handleShowBlogPost)

module.exports={
    blogRouter
}