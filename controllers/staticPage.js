const {Blog}=require("../models/blog")

async function handleRenderHomePage(req,res) {

    const allBlogs=await Blog.find().populate("createdBy", "fullName");

    res.render("home",{
        user:req.user,
        allBlogs
    });
}

async function handleRenderSignUpPage(req,res) {
    res.render("signup")
}

async function handleRenderLoginPage(req,res) {
    res.render("login")
}

async function handleAddPostPage(req,res) {
    res.render("addpost",{
        user:req.user
    })
}

async function handleUserLogOut(req,res) {
  req.user=undefined;
  res.clearCookie('token');
  res.redirect('/'); 

}

module.exports={
    handleRenderHomePage,
    handleRenderLoginPage,
    handleRenderSignUpPage,
    handleAddPostPage,
    handleUserLogOut
}