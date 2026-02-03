import express from 'express';
import User from '../models/User.js';
import jwt from 'jsonwebtoken'
import { protect } from '../middleware/protect.js';

//new mini express app to work with login,etc
const router=express.Router();

//Route for Register
router.post('/register',async (req,res)=>{
    const {username,email,password}=req.body;
    try{
        if(!username || !email ||!password){
            return res.status(403).json({message:"Please fill all the fields"});

        }
        const userExists=await User.findOne({$or: [{email}, {username}]});
        if(userExists){
            if(userExists.email === email){
                return res.status(403).json({message:"Email already exists"})
            }
            return res.status(403).json({message:"Username already exists"})
        }
        const user=await User.create({username,email,password});
        const token=generateToken(user._id);
        res.status(200).json({
            id:user._id,
            username:user.username,
            email:user.email,
            token
        });
    }catch(err){
        console.error("Signup Error:", err);
        if(err.code === 11000){
            return res.status(403).json({message:"Username or Email already exists"})
        }
        res.status(500).json({message:"Server Error"})
    }
});

router.post('/login',async(req,res)=>{
    const {email,password}=req.body;
    try{
         if(!email ||!password){
            return res.status(403).json({message:"Please fill all the fields"})
        }
        const user=await User.findOne({email});
        if(!user || !(await user.matchPassword(password))){

               return res.status(403).json({message:"Invalid Credentials"})
        }
        const token=generateToken(user._id)
        res.status(200).json({
            id:user._id,
            username:user.username,
            email:user.email,
            token
        });
    }catch(err){
        res.status(500).json({message:"Server Error"})
    }
})

//middleware Protect to check token
router.get("/me",protect,async (req,res)=>{
    res.status(200).json(req.user)
})

//generate jwt token,id-unique id stored in db for user
const generateToken=(id)=>{
    return jwt.sign({id},process.env.JWT_SECRET,{expiresIn:"30d"})
}

export default router;

