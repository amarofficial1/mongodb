import { Router } from "express";
import book from "../model/model.js"
const route=Router()

route.post("/addbook",async (req,res)=>{
    try {
        const {Title,Author,Price,PublishedYear,Availability}=req.body
        const result= await book.findOne({Title:Title})
        if(result)
            res.status(400).json({msg:"Book Already Exists"})
        else
        {
            const newbook= new book({
                Title:Title,Author:Author,Price: Number(Price),PublishedYear: Number(PublishedYear),Availability:Availability
            })
            await newbook.save()
            res.status(201).json({msg:"Book Added Successfully ^-^"})
        }
    } catch (error) {
        console.error(error);
    res.send("something went wrong *-*")
    }
})

route.get("/allbooks",async(req,res)=>{
    try {
        const allbooks=await book.find()
        if(!allbooks)
            res.status(400).json({msg:"Book Library Empty :("})
        else
        res.status(200).json({allbooks})
    } catch (error) {
        res.status(500).json("something went wrong *-*")
        console.log(error);
        
    }
})

route.delete("/deletebook",async(req,res)=>{
    try {
        const Title=req.body.Title
        console.log(Title);
        
        if(await book.findOne({Title:Title}))
        {
            await book.deleteOne({Title:Title})
            res.status(201).json({msg:"Book Deleted Successfully ^-^"})
        }
        else
            res.status(400).json({msg:"Book doesn't exist :/"})

    } catch (error) {
         console.error(error);
    res.send("something went wrong *-*")
    
    }
})

route.put("/update/:id",async(req,res)=>{
    try {
        if(await book.findOne({_id:req.params.id}))
        {
            const {Title,Author,Price,PublishedYear,Availability}=req.body
            await book.findByIdAndUpdate({_id:req.params.id},{Title:Title,Author:Author,Price: Number(Price),PublishedYear: Number(PublishedYear),Availability:Availability})
            res.status(201).json({msg:"Book Details Updated Successfully ^-^"})
        }
        else
            res.status(400).json({msg:"Book doesn't Exist :/"})
    } catch (error) {
         console.error(error);
    res.send("something went wrong *-*")
    }
})

route.patch("/update",async(req,res)=>{
    try {
        const{Title,Availability}=req.body
        if(await book.findOne({Title:Title}))
        {
            //await book.updateOne({Title:Title},{Availability:Availability})
            //or u can write like this
            await book.updateOne({Title:Title},{$set:{Availability:Availability}})
            res.status(201).json({msg:"Book Details Updated Successfully ^-^"})
        }
        else
            res.status(400).json({msg:"Book doesn't Exist :/"})
    } catch (error) {
         console.error(error);
    res.send("something went wrong *-*")
    }
})
export default route