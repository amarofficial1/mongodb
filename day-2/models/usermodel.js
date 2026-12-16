import { Schema, model } from "mongoose";
const userschema= new Schema({firstname:String,lastname:String,username:{type:String,required:true,unique:true},
    password:{type:String,required:true},userrole:{type:String,enum:['admin','user'],required:true}
})
const user=model("user",userschema)
export default user