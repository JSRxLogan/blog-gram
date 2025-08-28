const express=require("express")
const categoryRouter=express.Router()

const {handleCategoryTech,handleCategoryPhilosophy,handleCategoryPoem,handleCategoryrandom}=require("../controllers/category")

categoryRouter.get("/tech",handleCategoryTech)
categoryRouter.get("/philosophy",handleCategoryPhilosophy)
categoryRouter.get("/poem",handleCategoryPoem)
categoryRouter.get("/random",handleCategoryrandom)

module.exports={
    categoryRouter
}