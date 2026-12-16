import { Router } from "express";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import user from "../models/usermodel.js";


const router = Router()
// const user = new Map()

router.post('/signup', async (req, res) => {
    try {

        const { FirstName, LastName, UserName, Password, UserRole } = req.body
        console.log(UserName);

        try {
            const newPassword = await bcrypt.hash(Password, 10)
            console.log(newPassword);
            // const result = user.get(UserName)
            const result = await user.findOne({ username: UserName })
            if (result) {
                return res.status(400).json({ msg: "user already exist" })
            }
            else {
                // user.set(UserName, { FirstName, LastName, newPassword, UserRole })
                const User = new user({
                    firstname: FirstName,
                    lastname: LastName,
                    username: UserName,
                    password: newPassword,
                    userrole: UserRole
                });
                await User.save();

                return res.status(201).json({ msg: "user registered successfully" })
            }
        }
        catch (err) {
            return res.send("something went wrong re-enter details :(")
        }
    }
    catch (err) {
        return res.send("something went wrong")
    }
})

router.post('/login', async (req, res) => {
    try {
        const { UserName, Password } = req.body
        // const result = user.get(UserName)
        const result = await user.findOne({ username: UserName })

        console.log(result);

        if (!result) {
            return res.status(401).json({ msg: "user not registered" })
        }
        const valid = await bcrypt.compare(Password, result.password)
        // if(valid){
        //     return res.send("user logged in successfully")
        // }
        // else{
        //     return res.send("Incorrect username/Password")
        // }
        if (valid) {
            const token = jwt.sign({ UserName, UserRole: result.userrole }, process.env.SECRET_KEY, { expiresIn: '1h' })
            console.log(token);
            if (token) {
                res.cookie('authToken', token, {
                    httpOnly: true
                })
                res.status(200).json({ msg: 'Succesfully loggedin' })
            }
            else {
                res.status(400).json({ msg: 'Something wrong in token generation' })
            }
        }
        else {
            return res.status(401).json({ msg: "Incorrect Password" })
        }

    }
    catch (err) {
        res.send("something went wrong")
    }
})

export default router