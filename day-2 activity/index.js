import express, { json } from "express"
import dotenv from "dotenv"
import mongoose from "mongoose"
import route from "./route/book.js"
dotenv.config()
const app=express()
app.listen(process.env.port,()=>{
    console.log("Service running on port no: ",process.env.port)
})
app.use(json())
app.use("/",route)

// mongoose.connect('mongodb://localhost:27017/LibraryDB').then(() => {//you can do it in async way also
//     console.log("MongoDB connected")
// }).catch((err) => {
//     console.log("MongoDB connection error:", err)
// })
mongoose.connect(process.env.MONGO_URI).then(() => {//you can do it in async way also
    console.log("MongoDB connected")
}).catch((err) => {
    console.log("MongoDB connection error:", err)
})