const mongoose=require("mongoose");


const databse=mongoose.connect("mongodb://localhost:27017/");

databse.then(()=>{
    console.log("connected succesfully")
})
.catch((err)=>{
    console.log("connection is not build")
})


module.exports=databse