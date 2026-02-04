import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.js'
import {connectDB} from './config/db.js'
dotenv.config();
const app=express();

//all origins to prevent CORS issues
app.use(cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    credentials: true
}));

const PORT=process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
    res.json({ message: "Backend is running successfully" });
});

app.use("/",authRoutes)

connectDB();

app.listen(PORT,()=>{
    console.log(`Server Started ${PORT}`)
});

export default app;