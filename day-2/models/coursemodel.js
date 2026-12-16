import { Schema, model } from "mongoose";
const courseschema= new Schema({ CourseName: { type: String, unique: true },
    CourseID: {type:String,unique:true},
    CourseType: String,
    Description: String,
    Price: Number})

const course=model("course",courseschema)
export default course