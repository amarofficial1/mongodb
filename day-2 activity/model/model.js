import { Schema, model } from "mongoose";
const bookschema=new Schema({Title:{type:String,required:true,unique:true},Author:String,Price:Number,PublishedYear:Number,Availability:String})
const  book=model("Book",bookschema)
export default book