const {User}=require("../models/user")
const {createTokenForUser,verifyToken}=require("../services/authentication")

async function handleUserSignup(req,res) {
    const {fullName,email,password}=req.body

    const user=await User.create({
        fullName,
        email,
        password
    })

    const token=createTokenForUser(user)
    res.cookie("token",token)

    const userPayload=verifyToken(token)

    req.user=userPayload

    return res.render("home",{
        user:userPayload
    });
}

async function handleUserLogin(req,res) {
    const {email,password}=req.body

    try{
        const token=await User.matchPasswordAndGenerateToken({email,password})
         res.cookie("token",token)
    }

    catch (error){
        return res.render("login",{
            error:"Invalid email or password"
        })
    }

    return res.redirect("/")
}

module.exports={
    handleUserLogin,
    handleUserSignup,
}