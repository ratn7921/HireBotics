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

const listAllUsers = async () => {
    await connectDB();
    try {
        const users = await User.find({});
        console.log(`Found ${users.length} users:`);
        users.forEach(u => console.log(`- ${u.fullname} <${u.email}> [role: ${u.role}]`));
        process.exit();
    } catch (error) {
        console.error('Error listing users:', error);
        process.exit(1);
    }
};

listAllUsers();
