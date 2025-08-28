const {Comment}=require("../models/comment")

async function handlePostComment(req,res) {
    const blogId=req.params.id
    const commentorId=req.user.id
    const {comment}=req.body

    await Comment.create({
       content:comment,
       createdBy:commentorId,
       blogId:blogId
    })

    res.redirect(`/blog/${blogId}`)
}

module.exports={
    handlePostComment
}