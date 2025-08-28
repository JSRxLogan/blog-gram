const { Blog } = require("../models/blog");
const {Comment} = require("../models/comment")

async function handleBlogPost(req, res) {
  const { title, body, type } = req.body;

  try {
    const blog = await Blog.create({
      title,
      body,
      type,
      createdBy: req.user.id,
      coverImageUrl: `/uploads/${req.user.id}/${req.file.filename}`
    });

    return res.status(201).redirect("/");

  } catch (err) {
    console.error("Error creating blog:", err);
    return res.status(500).json({ error: "Failed to create blog post" });
  }
}

async function handleShowBlogPost(req,res) {
  const blogId=req.params.id

  const blog = await Blog.findById(blogId)
  .populate("createdBy", "fullName profileImageUrl");

  const comment= await Comment.find({
    blogId:blogId
  })  .populate("createdBy", "fullName profileImageUrl");

  if(!blog) return res.send({error:"no such blog"})

    return res.render("blogpage",{
      blog:blog,
      comments:comment,
      user:req.user
    })
}

module.exports = {
  handleBlogPost,
  handleShowBlogPost
};
