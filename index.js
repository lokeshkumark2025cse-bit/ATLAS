const express= require('express')
const mongoose=require('mongoose')
require('dotenv').config()
const app=express()



mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("Atlas Database connected Successfully")
})
.catch((err)=>{
    console.log(err)
})

app.listen(process.env.port||2026,()=>{
      console.log("Server running on port")
})

  
