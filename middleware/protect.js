import User from "../models/User.js";
import jwt from "jsonwebtoken";

export const protect=async (req,res,next)=>{
    let token;

    if(req.headers.authorization && req.headers.authorization.startsWith("Bearer") ){
        try{
              token=req.headers.authorization.split(" ")[1];

        const decode=jwt.verify(token,process.env.JWT_SECRET)

        req.user=await User.findById(decode.id).select("-password");
        return next();
        }catch(err){
            return res.status(403).json({message:"Not Authorized,token failed"})
        }

    }
    return res.status(403).json({message:"Not Authorized,token failed"});

}


