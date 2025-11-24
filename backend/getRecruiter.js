import mongoose from "mongoose";
import dotenv from "dotenv";
import { User } from "./models/user.model.js";

dotenv.config();

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected successfully');
    } catch (error) {
        console.error('MongoDB connection failed:', error);
        process.exit(1);
    }
};

const getRecruiter = async () => {
    await connectDB();
    try {
        const recruiter = await User.findOne({ role: 'recruiter' });
        if (!recruiter) {
            console.log('No recruiter user found.');
        } else {
            console.log(`Recruiter email: ${recruiter.email}`);
        }
        process.exit();
    } catch (error) {
        console.error('Error fetching recruiter:', error);
        process.exit(1);
    }
};

getRecruiter();
