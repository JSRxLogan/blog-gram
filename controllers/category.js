const { Blog } = require("../models/blog");
async function handleCategoryTech(req,res) {
    const techBlogs=await Blog.find({type:"tech"}).populate("createdBy", "fullName");

    res.render("techpage",{
        user:req.user,
        techBlogs
    });
}

async function handleCategoryPhilosophy(req,res) {
    const philosophyBlogs=await Blog.find({type:"philosophy"}).populate("createdBy", "fullName");

    res.render("philosophypage",{
        user:req.user,
        philosophyBlogs
    });
}

async function handleCategoryPoem(req,res) {
    const poemBlogs=await Blog.find({type:"poem"}).populate("createdBy", "fullName");

    res.render("poempage",{
        user:req.user,
        poemBlogs
    });
}

async function handleCategoryrandom(req,res) {
    const randomBlogs=await Blog.find({type:"random"}).populate("createdBy", "fullName");

    res.render("randompage",{
        user:req.user,
        randomBlogs
    });
}


module.exports={
    handleCategoryTech,
    handleCategoryPhilosophy,
    handleCategoryPoem,
    handleCategoryrandom
}