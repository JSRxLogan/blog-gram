const {Schema,model,Mongoose, default: mongoose}=require("mongoose");

const blogSchema=new Schema({
    title:{
        type:String,
        required:true
    },

    body:{
        type:String,
        required:true
    },

    type:{
        type:String,
        enum:["tech","philosophy","poem","random"],
        default:"random"
    },

    coverImageUrl:{
        type:String,
    },

    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user"
    }
},{timestamps:true})

const Blog=model("blog",blogSchema)

module.exports={
    Blog
}