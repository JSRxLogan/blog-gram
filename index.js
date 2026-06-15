const express = require("express")
const cookieParser=require("cookie-parser")
const app = express();

const dotenv=require("dotenv")
dotenv.config()

const PORT = process.env.PORT || 3000;
const MONGODB_URL=process.env.MONGODB_URL

const {connectMongoDb}=require("./connection")
const { staticRouter } = require("./routes/staticPage")
const { userRouter } = require("./routes/user")
const { blogRouter}= require("./routes/blog")
const { categoryRouter}=require("./routes/category")
const { commentRouter}=require("./routes/comment")
const {checkForAuthenticationCookie}=require("./middleware/user")

const path = require("path");

app.set('view engine', 'ejs');
app.set('views', path.resolve('./views'));

connectMongoDb(MONGODB_URL)
    .then(() => console.log("Mongodb is connected"))

app.use(express.urlencoded({ extended: false }))
app.use(cookieParser())
app.use(express.static('public'));
app.use(checkForAuthenticationCookie("token"))


app.use("/", staticRouter)
app.use("/user", userRouter)
app.use("/blog",blogRouter)
app.use("/category",categoryRouter)
app.use("/comment",commentRouter)

app.listen(PORT, () => {
    console.log(`APP started at PORT:${PORT}`)
})