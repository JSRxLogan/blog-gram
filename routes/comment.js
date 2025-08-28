const express=require("express")
const commentRouter=express.Router();

const {handlePostComment}=require("../controllers/comment")

commentRouter.post("/:id",handlePostComment)

module.exports={
    commentRouter
}