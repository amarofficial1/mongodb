import express, { json } from 'express'
import dotenv from "dotenv"
import mongoose from "mongoose"
import route from './routes/studentroute.js'
const app = express()
dotenv.config()
app.use(json())
app.use("/students",route)
app.get('/', (req, res) => {
  res.send('Hello World')
})
// const port=process.env.port || 3000
app.listen(process.env.port, () => {
  console.log('Server is running on : '+ process.env.port)
})

mongoose.connect('mongodb://127.0.0.1:27017/studentsdb') //this is an async function
    .then(() => console.log('Connected to MongoDB!'))
    .catch(err => console.error('Could not connect to MongoDB...', err));
