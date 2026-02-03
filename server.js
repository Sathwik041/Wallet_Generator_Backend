import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.js'
import {connectDB} from './config/db.js'
dotenv.config();
const app=express();

app.use(cors());
const PORT=process.env.PORT || 3000;

app.use(express.json());

app.use("/api/users",authRoutes)

connectDB();

app.listen(PORT,()=>{
    console.log(`Server Started ${PORT}`)
});

export default app;