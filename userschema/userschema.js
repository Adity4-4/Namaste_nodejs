
const mongoose=require("mongoose")


let userschema=mongoose.Schema(
{
    firstName:String,
    lastName:String,
    emailId:{
        type:String,
        unique:true
    },
    password:String
    },{
        timestamps:true
    },
)

const User=mongoose.model("user",userschema)


module.exports=User