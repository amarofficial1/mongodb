import { Router } from "express";
import Student from "../models/student.js";
const route=Router()
route.get("/",(req,res)=>{
    res.send("Students HomePage")
})
route.post("/",async(req,res)=>{
    try {
        const newstudent=new Student({
            name: req.body.name,
            age: req.body.age,
            grade: req.body.grade
        })
        await newstudent.save()
        res.status(200).json({msg:"Success"})
    } catch (error) {
        res.status(500).json({error:"Internal server error"})
    }

})
route.get('/find', async (req, res) => {
    try {
        const student = await Student.find();
        if (!student) {
            return res.status(404).json({ error: 'Student not found' });
        }
        res.json(student);
    } catch (error) {
        console.error('Error fetching student:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

route.get('/:name', async (req, res) => {
    try {
        const student = await Student.findOne({ name: req.params.name });
        if (!student) {
            return res.status(404).json({ error: 'Student not found' });
        }
        res.json(student);
    } catch (error) {
        console.error('Error fetching student:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

route.patch('/:name', async (req, res) => {
    try {
        const student = await Student.findOne({ name: req.params.name });
        console.log(student);
        if (!student) {
            return res.status(404).json({ error: 'Student not found' });
        }
        if (req.body.name !== undefined) student.name = req.body.name;
        if (req.body.age !== undefined) student.age = req.body.age;
        if (req.body.grade !== undefined) student.grade = req.body.grade;
        await student.save();
        res.json(student);
    } catch (error) {
        console.error('Error updating student:', error);
        res.status(400).json({ error: 'Bad Request' });
    }
});

route.delete('/:name', async (req, res) => {
    try {
        const deletedStudent = await Student.findOneAndDelete({ name: req.params.name });
        if (!deletedStudent) {
            return res.status(404).json({ error: 'Student not found' });
        }
        res.json({ message: 'Student deleted successfully' });
    } catch (error) {
        console.error('Error deleting student:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});
export default route
