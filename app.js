const express=require("express");

const db=require("./config/database")
const User=require("./userschema/userschema.js")
const app=express();

const bcrypt=require("bcrypt")

app.use(express.json());
app.post("/signup",async(req,res)=>{
  try{  
    const{firstName,lastName,emailId,password}=req.body
    
    const pass=await bcrypt.hash(password,10)
    
    const user=new User({
        firstName,lastName,emailId,password:pass
    });
    const data =await user.save()
    console.log(data)
    res.send("Hello world")}
    catch(err){
        // res.status(400).send("Data is not sended")
        throw new Error(err);
            
        }
})


app.delete("/del",async(req,res)=>{

    let user=await User.deleteOne({_id:"6a6c7c3a51f16263ec475a09"})
    console.log(user)
    res.send(user)
    
})

app.listen(3001,()=>{
    console.log("app is runinng on port 3001")
})