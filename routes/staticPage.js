const express=require("express")
const staticRouter=express.Router();

const {handleRenderHomePage,handleRenderSignUpPage,handleRenderLoginPage,handleAddPostPage,handleUserLogOut}=require("../controllers/staticPage")

staticRouter.get("/",handleRenderHomePage)
staticRouter.get("/signup",handleRenderSignUpPage)
staticRouter.get("/login",handleRenderLoginPage)
staticRouter.get("/addpost",handleAddPostPage)
staticRouter.get("/logout",handleUserLogOut)

module.exports={
    staticRouter
}