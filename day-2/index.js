import express, { json } from "express"
import dotenv from "dotenv"
import mongoose from "mongoose"
import router from "./router/route.js"
import admin from "./router/adminroute.js"
import user from "./router/userroute.js"
import { authenticate } from "./middleware/auth.js"
import admincheck from "./middleware/admin.js"


dotenv.config()
const app = express()
app.use(json())
app.use("/",router)
app.use("/admin",authenticate,admincheck,admin)
app.use("/user",authenticate,user)

const mongodbURI = process.env.MONGODB_URI || "mongodb://localhost:27017/KBA-COURSE"
mongoose.connect(mongodbURI).then(() => {//you can do it in async way also
    console.log("MongoDB connected")
}).catch((err) => {
    console.log("MongoDB connection error:", err)
})


app.listen(process.env.PORT, () => {
    console.log("app is listening to port no", process.env.PORT);
})